# Backlog Profesional Completo — Explorador Espacial

> **Fuente de verdad estructurada:** [`backlog.json`](./backlog.json) (`schema 2.1.0` — **Nivel Corporativo Autocontenido**: **7 Épicas**, **20 Features**, **77 ítems ejecutables**, **31 labels**, **7 milestones**, **7 campos Project v2**)  
> **Exportación tabular (29 columnas, UTF-8 BOM):** [`backlog.csv`](./backlog.csv)  
> **Estándares operativos (DoR, DoD y Política QA):** [`DOR_Y_DOD.md`](./DOR_Y_DOD.md)  
> **Guía detallada de arranque:** [`SPRINT_0_DETALLADO.md`](./SPRINT_0_DETALLADO.md)  
> **Estrategia de producto:** **"Dos Productos / Capítulo 1 primero"** — El **Producto 1.0 (Capítulo 1)** totaliza **`1.372 h`** (61 ítems en Sprints 0–10, incluyendo **`214 h` de QA explícita = 15,6 %** dentro del rango objetivo `1.000–1.500 h`). El **Capítulo 2** queda congelado en épicas + tareas QA (`4.300 h`, 16 ítems en Sprints 11–16) hasta aprobar **`GATE-03` (`Go/No-Go #3`)**.

---

## 1. Resumen Ejecutivo por Milestone, QA y Calendario Realista

| Milestone | Épica | Sprints | Ítems | Horas Totales | Horas QA | SP | Rango Informe | Part-Time (~11 h/sem) | Full-Time (~35 h/sem) | Gate / Criterio de Salida |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **M0** | `EP-01` | Sprint 0 | 11 | **134 h** | 10 h | 46 | 100–150 h | ~2,8 meses | ~3,8 sem | Go/No-Go #1: Tests xUnit 1:1 NASA y 1:5 calibrados en verde + pivote Jolt validado + 3 rebases Krakensbane con 0 jitter + QA-001 aprobada |
| **M1A** | `EP-02` | Sprints 1–4 | 20 | **416 h** | 48 h | 116 | 300–450 h | ~8,7 meses | ~2,7 meses | Go/No-Go #2: Misión completa Tierra -> Luna Procedural -> Tierra con naves JSON, 0 jitter, VRAM < 4,5 GB y QA-002..QA-005 aprobadas |
| **M1B** | `EP-03` | Sprint 5 | 6 | **136 h** | 12 h | 40 | 100–150 h | ~2,8 meses | ~3,9 sem | Alunizaje estable en parche real LOLA 1:5 (Shackleton/C1) con Horizon-Map 8 acimuts, Ground Clamps, VRAM <= 4,8 GB y QA-006 aprobada |
| **M2** | `EP-04` | Sprints 6–10 | 24 | **686 h** | 144 h | 188 | 500–750 h | ~14,4 meses | ~4,5 meses | Go/No-Go #3 / Release Producto 1.0: Campaña completa de Ascenso Directo Tierra-Luna-Tierra a 60 FPS en RTX 3050, validada por QA-007..QA-012 y playtesters |
| **🏆 CAPÍTULO 1** | `EP-01..04` | **Sprints 0–10** | **61** | **1.372 h** | **214 h (15,6 %)** | **390** | **1.000–1.500 h** | **~2,4 años** | **~9,0 meses** | **Producto 1.0 publicable (`v1.0.0`)** |
| **M3** | `EP-05` | Sprints 11–12 | 6 | **1.180 h** | 80 h | 110 | 900–1.400 h | *(Post-1.0)* | ~7,8 meses | Docking en LLO con estaciones asimétricas (tensor 3x3), EVA operativa, 5 propelentes/5 ciclos, banco de ensayos y QA-013 aprobada |
| **M4** | `EP-06` | Sprints 13–14 | 5 | **1.500 h** | 100 h | 97 | 1.200–1.900 h | *(Post-1.0)* | ~9,9 meses | Base polar autosostenible con LunarBaseCatchUpSim, 40 kW FSP/torres solares, dosimetría GCR/SPE, ECLSS BVAD y QA-014 aprobada |
| **M5** | `EP-07` | Sprints 15–16 | 5 | **1.620 h** | 120 h | 97 | 1.400–2.200+ h | *(Post-1.0)* | ~10,7 meses | Bucle industrial cerrado en la Luna (minería PSR/ilmenita/FFC/MOE, Lunamer/sinterización, repostaje local) y QA-015 aprobada |
| **CAPÍTULO 2** | `EP-05..07` | **Sprints 11–16** | **16** | **4.300 h** | **300 h** | **304** | **3.500–5.500+ h** | *(Post-1.0)* | **~2,4 años** | **Base Lunar + ISRU autosuficiente** |
| **GRAN TOTAL** | `EP-01..07` | **Sprints 0–16** | **77** | **5.672 h** | **514 h** | **694** | **4.500–7.000+ h** | — | **~3,1 años** | **Visión Completa del Simulador** |

### Distribución Profesional por Tipo de Ítem

| Tipo de Ítem | Prefijo | Cantidad | Horas | Nivel de Especificación Autocontenida (`schema 2.1.0`) |
| :--- | :---: | :---: | :---: | :--- |
| **User Story** | `US-XXX` | 21 | 550 h | Contexto + Como/Quiero/Para + flujo UX completo paso a paso + casos borde + Gherkin estricto `Dado/Cuando/Entonces`. |
| **Technical Issue** | `TECH-XXX` | 23 | 540 h | Contexto + clases/structs/contratos exactos + ecuaciones y constantes NASA/Jolt/LOLA + presupuesto CPU/GC/VRAM. |
| **Spike** | `SPIKE-XXX` | 2 | 30 h | Preguntas técnicas empíricas, timebox estricto, experimentos reproducibles y entregable ADR de decisión. |
| **QA Task** | `QA-XXX` | 15 | 514 h | Plan de pruebas + matriz estructurada `TC-01`..`TC-0N` + herramientas (`dotnet test`, RenderDoc, VS 2026) + plantilla de evidencia. |
| **Gate** | `GATE-XX` | 3 | 38 h | Protocolo formal de auditoría, lista de evidencias obligatorias y criterios objetivos `GO` vs `NO-GO` + remediación. |
| **Epic** | `EPIC-XXX` | 13 | 4.000 h | Alcance técnico completo de Cap. 2 congelado hasta `GATE-03` + desglose tentativo de futuras User Stories/Issues. |

```mermaid
flowchart LR
    M0["M0 / EP-01\nSprint 0 (134 h | QA-001)"] --> G1{"GATE-01\nGo/No-Go #1"}
    G1 --> M1A["M1A / EP-02\nSprints 1-4 (416 h | QA-002..005)"]
    M1A --> G2{"GATE-02\nGo/No-Go #2"}
    G2 --> M1B["M1B / EP-03\nSprint 5 (136 h | QA-006)"]
    M1B --> M2["M2 / EP-04\nSprints 6-10 (686 h | QA-007..012)"]
    M2 --> G3{"GATE-03\nRelease 1.0"}
    G3 --> M3["M3 / EP-05\nSprints 11-12 (1.180 h | QA-013)"]
    M3 --> M4["M4 / EP-06\nSprints 13-14 (1.500 h | QA-014)"]
    M4 --> M5["M5 / EP-07\nSprints 15-16 (1.620 h | QA-015)"]
```

---

## 2. Mapa Completo de Épicas y Features (`20 Features`)

| Feature | Épica | Milestone | Valor / Objetivo | Ítems Hijos (incl. QA) | Horas | SP |
| :--- | :---: | :---: | :--- | :--- | :---: | :---: |
| **FEAT-01 — Entorno Local, Solución .NET 8.0 y Gobierno Arquitectónico** | `EP-01` | `M0` | Garantiza un flujo reproducible de desarrollo, compilación, debugging C# y control de versiones en el hardware real del proyecto. | [`TECH-001`](#tech-001), [`TECH-002`](#tech-002) | 16 h | 5 |
| **FEAT-02 — Motor Matemático SimCore (1:1 NASA y Leyes de Escalado 1:5)** | `EP-01` | `M0` | Asegura física aeroespacial rigurosa, calibrada para jugabilidad 1:5 y 100 % testeable de forma headless. | [`TECH-003`](#tech-003), [`TECH-004`](#tech-004), [`TECH-005`](#tech-005), [`TECH-006`](#tech-006) | 64 h | 23 |
| **FEAT-03 — Persistencia JSON v1, Vertical Slice Jolt/Krakensbane y Go/No-Go #1** | `EP-01` | `M0` | Elimina riesgos críticos de físicas Jolt y precisión flotante desde la Semana 1 antes de escalar el proyecto. | [`TECH-007`](#tech-007), [`SPIKE-001`](#spike-001), [`US-001`](#us-001), [`QA-001`](#qa-001), [`GATE-01`](#gate-01) | 54 h | 18 |
| **FEAT-04 — Planetas Esféricos Cube-Sphere, Reverse-Z y Atmósfera Rayleigh** | `EP-02` | `M1A` | Permite transiciones continuas órbita–superficie con paridad exacta CPU/GPU y dentro de 6 GB de VRAM. | [`SPIKE-002`](#spike-002), [`TECH-008`](#tech-008), [`TECH-009`](#tech-009), [`US-002`](#us-002), [`QA-002`](#qa-002) | 106 h | 29 |
| **FEAT-05 — Aerodinámica 360°, Oclusión Térmica, FSM de 2 Modos y Control de Actitud** | `EP-02` | `M1A` | Proporciona vuelo atmosférico, reentrada escudo-adelante estable y transiciones limpias a órbita. | [`TECH-010`](#tech-010), [`US-003`](#us-003), [`TECH-011`](#tech-011), [`US-004`](#us-004), [`QA-003`](#qa-003) | 104 h | 32 |
| **FEAT-06 — Integración RK4/RK45, Time Warp Sin Tunneling y Guardado de Misiones** | `EP-02` | `M1A` | Hace viables tránsitos lunares de varios días en segundos sin romper órbitas ni perder partidas. | [`TECH-012`](#tech-012), [`TECH-013`](#tech-013), [`US-005`](#us-005), [`US-006`](#us-006), [`QA-004`](#qa-004) | 102 h | 29 |
| **FEAT-07 — Instrumentación de Vuelo 100 % C# (Navball, MapView, Maniobras) y Go/No-Go #2** | `EP-02` | `M1A` | Traduce la mecánica orbital en controles intuitivos y valida que volar a la Luna sea genuinamente divertido. | [`US-007`](#us-007), [`US-008`](#us-008), [`US-009`](#us-009), [`QA-005`](#qa-005), [`GATE-02`](#gate-02) | 104 h | 26 |
| **FEAT-08 — Pipeline Python NASA LRO LOLA 1:5 y Horizon-Map de 8 Acimuts** | `EP-03` | `M1B` | Automatiza en Git la ingesta geodésica lunar y el horneado de sombras de horizonte sin dependencias pesadas como QGIS. | [`TECH-014`](#tech-014), [`TECH-015`](#tech-015) | 54 h | 16 |
| **FEAT-09 — Terreno Polar Shackleton, Self-Shadowing PSR y Anclaje en Superficie** | `EP-03` | `M1B` | Crea el entorno realista de cimas iluminadas y cráteres PSR de 30 K con aterrizaje estable en pendientes. | [`TECH-016`](#tech-016), [`US-010`](#us-010), [`US-011`](#us-011), [`QA-006`](#qa-006) | 82 h | 24 |
| **FEAT-10 — Editor Modular VAB 3D y Calculadora de Ingeniería en Vivo** | `EP-04` | `M2` | Permite al jugador diseñar, iterar y diagnosticar cohetes multietapa con feedback físico inmediato. | [`TECH-017`](#tech-017), [`US-012`](#us-012), [`US-013`](#us-013), [`US-014`](#us-014), [`QA-007`](#qa-007) | 136 h | 42 |
| **FEAT-11 — Catálogo de 12–15 Piezas, Propelentes, Materiales Core y Economía** | `EP-04` | `M2` | Convierte Tsiolkovski, la metalurgia y los escudos térmicos en decisiones estratégicas reales con restricciones económicas. | [`TECH-018`](#tech-018), [`US-015`](#us-015), [`US-016`](#us-016), [`US-017`](#us-017), [`QA-008`](#qa-008) | 138 h | 37 |
| **FEAT-12 — Arte 3D Hard-Surface (.glb), PBR KTX2/BC7, VFX y Audio Dinámico** | `EP-04` | `M2` | Eleva el simulador de prototipo funcional a producto visual y sensorialmente atractivo dentro de 6 GB VRAM. | [`TECH-019`](#tech-019), [`TECH-020`](#tech-020), [`US-018`](#us-018), [`US-019`](#us-019), [`QA-009`](#qa-009) | 150 h | 39 |
| **FEAT-13 — Misiones Tutorial, UX de Campaña (1:5 / 1:1) y Optimización Final** | `EP-04` | `M2` | Reduce la barrera de entrada del género hard-sci-fi y garantiza rendimiento estable en el hardware objetivo. | [`US-020`](#us-020), [`US-021`](#us-021), [`TECH-021`](#tech-021), [`TECH-022`](#tech-022), [`QA-010`](#qa-010) | 134 h | 39 |
| **FEAT-14 — Release Engineering Windows x64, QA Release Candidate, Playtest y v1.0.0** | `EP-04` | `M2` | Asegura una entrega comercial/Early Access libre de defectos críticos y validada con jugadores reales. | [`QA-011`](#qa-011), [`TECH-023`](#tech-023), [`QA-012`](#qa-012), [`GATE-03`](#gate-03) | 128 h | 31 |
| **FEAT-15 — Rendezvous, Docking Físico Asimétrico y EVA (Cap. 2)** | `EP-05` | `M3` | Desbloquea arquitecturas LOR y transporte de módulos pesados de 15 t a superficie lunar. | [`EPIC-001`](#epic-001), [`EPIC-002`](#epic-002) | 460 h | 42 |
| **FEAT-16 — Propulsión/Metalurgia Avanzada y Banco de Ensayos Físicos (Cap. 2)** | `EP-05` | `M3` | Completa los 5 propelentes, 5 ciclos de motor, trampa del titanio y progresión por pruebas reales. | [`EPIC-003`](#epic-003), [`EPIC-004`](#epic-004), [`EPIC-005`](#epic-005), [`QA-013`](#qa-013) | 720 h | 68 |
| **FEAT-17 — Simulador Catch-Up Lunar, Hábitats Inflables y Energía Polar/Nuclear (Cap. 2)** | `EP-06` | `M4` | Sostiene bases lunares en tiempo acelerado resolviendo la noche lunar y la masa presurizada. | [`EPIC-006`](#epic-006), [`EPIC-007`](#epic-007) | 680 h | 42 |
| **FEAT-18 — Dosimetría de Radiación GCR/SPE y Soporte Vital Cerrado ECLSS (Cap. 2)** | `EP-06` | `M4` | Introduce supervivencia humana rigurosa basada en Chang'e 4 y NASA BVAD. | [`EPIC-008`](#epic-008), [`EPIC-009`](#epic-009), [`QA-014`](#qa-014) | 820 h | 55 |
| **FEAT-19 — Rovers con Terramecánica, Polvo Abrasivo y Construcción Local (Cap. 2)** | `EP-07` | `M5` | Habilita logística superficial, mitigación de polvo por pluma y blindaje constructivo sin vóxeles. | [`EPIC-010`](#epic-010), [`EPIC-011`](#epic-011) | 700 h | 42 |
| **FEAT-20 — Cadenas Industriales ISRU y Puerto Espacial Lunar Autosuficiente (Cap. 2)** | `EP-07` | `M5` | Cierra el bucle económico-logístico produciendo propelente y metales en la Luna. | [`EPIC-012`](#epic-012), [`EPIC-013`](#epic-013), [`QA-015`](#qa-015) | 920 h | 55 |

---

## 3. Índice Operativo por Milestone, Feature y Sprint

> Cada ID enlaza directamente a su **Ficha Técnica Corporativa Autocontenida** en la **Sección 5** (idéntica al cuerpo sincronizado en GitHub Issues). Todos los ítems heredan DoR y DoD de [`DOR_Y_DOD.md`](./DOR_Y_DOD.md).

### 3.1 `M0` — M0 — Fase 0: Fundamentos, SimCore net8.0 y Go/No-Go #1 (`134 h` | QA: `10 h`)

**Épica:** `EP-01` — Establecer entorno reproducible, arquitectura 100 % C# desacoplada, matemática aeroespacial verificada y Vertical Slice Jolt/Krakensbane sin jitter.  
**Criterio de Salida:** Go/No-Go #1: Tests xUnit 1:1 NASA y 1:5 calibrados en verde + pivote Jolt validado + 3 rebases Krakensbane con 0 jitter + QA-001 aprobada

#### Sprint 0 (`134 h` | QA: `10 h` | Features: `FEAT-01`, `FEAT-02`, `FEAT-03`)

| ID | Tipo | Feature | Título | Prio | Horas | SP | Estado | Dependencias |
| :--- | :--- | :---: | :--- | :-: | :-: | :-: | :-: | :--- |
| [`TECH-001`](#tech-001) | Technical Issue | `FEAT-01` | Instalar entorno local (.NET 8.0 SDK, Godot 4.7.2 .NET) y verificar debugging C# sin trampa _console.exe | P0 | 6 | 2 | Ready | — |
| [`TECH-002`](#tech-002) | Technical Issue | `FEAT-01` | Inicializar solución ExploradorEspacial.sln (SimCore net8.0, SimCore.Tests xUnit, GodotGame), Git LFS y ADRs | P0 | 10 | 3 | Ready | `TECH-001` |
| [`TECH-003`](#tech-003) | Technical Issue | `FEAT-02` | Implementar Atmosphere1976 (7 capas NASA) con compresión vertical 1:5 y tests xUnit | P0 | 12 | 5 | Ready | `TECH-002` |
| [`TECH-004`](#tech-004) | Technical Issue | `FEAT-02` | Implementar RocketMassSteiner (CoM/inercia por Steiner), DeLaval/Summerfield y validación Tsiolkovski 1:1 | P0 | 16 | 5 | Ready | `TECH-003` |
| [`TECH-005`](#tech-005) | Technical Issue | `FEAT-02` | Implementar SimRulesConfig (Leyes de Escalado 1:5), SuttonGravesScaled (S^1.5) y suite xUnit de balance | P0 | 16 | 5 | Ready | `TECH-004` |
| [`TECH-006`](#tech-006) | Technical Issue | `FEAT-02` | Implementar UniversalKeplerPropagator (Stumpff) y detector numérico de cruce SOI con Brent | P0 | 20 | 8 | Ready | `TECH-002` |
| [`TECH-007`](#tech-007) | Technical Issue | `FEAT-03` | Diseñar e implementar PersistenceService JSON v1 (OrbitalState vs SurfaceState) y esquema de naves JSON | P0 | 10 | 3 | Ready | `TECH-002` |
| [`SPIKE-001`](#spike-001) | Spike | `FEAT-03` | Spike Jolt Physics: pivote center_of_mass, compensación dV, max_linear_velocity=5000 y PID TVC | P0 | 14 | 5 | Ready | `TECH-004`, `TECH-007` |
| [`US-001`](#us-001) | User Story | `FEAT-03` | Lanzar un cohete de 2 etapas desde JSON con Krakensbane sin jitter y telemetría 64-bit | P0 | 14 | 5 | Ready | `TECH-005`, `TECH-006`, `SPIKE-001` |
| [`QA-001`](#qa-001) | QA Task | `FEAT-03` | QA Sprint 0: Plan maestro de QA, auditoría de suite NASA/1:5, validación de pivote Jolt y perfilado GC | P0 | 10 | 3 | Ready | `US-001` |
| [`GATE-01`](#gate-01) | Gate | `FEAT-03` | Gate Go/No-Go #1: auditoría integral y aprobación formal de cierre de Fase 0 | P0 | 6 | 2 | Ready | `QA-001` |

---

### 3.2 `M1A` — M1A — Fase 1A: Vertical Slice Tierra -> Luna Procedural (`416 h` | QA: `48 h`)

**Épica:** `EP-02` — Validar la experiencia completa de vuelo, reentrada, mecánica orbital Tierra–Luna e instrumentación con naves JSON antes de invertir en el VAB gráfico.  
**Criterio de Salida:** Go/No-Go #2: Misión completa Tierra -> Luna Procedural -> Tierra con naves JSON, 0 jitter, VRAM < 4,5 GB y QA-002..QA-005 aprobadas

#### Sprint 1 (`106 h` | QA: `12 h` | Features: `FEAT-04`)

| ID | Tipo | Feature | Título | Prio | Horas | SP | Estado | Dependencias |
| :--- | :--- | :---: | :--- | :-: | :-: | :-: | :-: | :--- |
| [`SPIKE-002`](#spike-002) | Spike | `FEAT-04` | Spike de 4 h y arquitectura de Viewport Único Forward+ con Reverse-Z y Earthshine | P0 | 16 | 5 | Backlog | `GATE-01` |
| [`TECH-008`](#tech-008) | Technical Issue | `FEAT-04` | Implementar PlanetQuadtreeLOD (Cube-Sphere con pool ~300 MeshInstance3D/StaticBody3D para Tierra y Luna) | P0 | 32 | 8 | Backlog | `SPIKE-002` |
| [`TECH-009`](#tech-009) | Technical Issue | `FEAT-04` | Generar colisionadores ConcavePolygonShape3D (< 3 km AGL, ThreadPool, 1/frame, sin skirts) | P0 | 26 | 8 | Backlog | `TECH-008` |
| [`US-002`](#us-002) | User Story | `FEAT-04` | Ver la atmósfera terrestre con dispersión Rayleigh continua desde plataforma hasta órbita | P1 | 20 | 5 | Backlog | `SPIKE-002`, `TECH-008` |
| [`QA-002`](#qa-002) | QA Task | `FEAT-04` | QA Sprint 1: Auditoría de terreno esférico, costuras LOD, BVH < 4 ms y presupuesto VRAM en RenderDoc | P0 | 12 | 3 | Backlog | `TECH-009`, `US-002` |

#### Sprint 2 (`104 h` | QA: `12 h` | Features: `FEAT-05`)

| ID | Tipo | Feature | Título | Prio | Horas | SP | Estado | Dependencias |
| :--- | :--- | :---: | :--- | :-: | :-: | :-: | :-: | :--- |
| [`TECH-010`](#tech-010) | Technical Issue | `FEAT-05` | Implementar AeroPropEngine: arrastre transónico, Max-Q, Barrowman + crossflow 360° + newtoniana | P0 | 28 | 8 | Backlog | `TECH-005` |
| [`US-003`](#us-003) | User Story | `FEAT-05` | Proteger cargas con cofias y reentrar con escudo térmico ablativo bajo calor Sutton-Graves | P0 | 24 | 8 | Backlog | `TECH-010` |
| [`TECH-011`](#tech-011) | Technical Issue | `FEAT-05` | Implementar VesselPhysicsController: FSM de 2 modos (Jolt Local + Krakensbane <-> On-Rails) con sync atómico | P0 | 24 | 8 | Backlog | `US-001`, `TECH-009` |
| [`US-004`](#us-004) | User Story | `FEAT-05` | Controlar la actitud de la nave en atmósfera y vacío con TVC adaptativo, RCS y ruedas de reacción | P1 | 16 | 5 | Backlog | `TECH-011` |
| [`QA-003`](#qa-003) | QA Task | `FEAT-05` | QA Sprint 2: Pruebas aerodinámicas 360°, oclusión de cofias, 20 switches Jolt<->On-Rails y saturación RCS | P0 | 12 | 3 | Backlog | `US-003`, `US-004` |

#### Sprint 3 (`102 h` | QA: `10 h` | Features: `FEAT-06`)

| ID | Tipo | Feature | Título | Prio | Horas | SP | Estado | Dependencias |
| :--- | :--- | :---: | :--- | :-: | :-: | :-: | :-: | :--- |
| [`TECH-012`](#tech-012) | Technical Issue | `FEAT-06` | Implementar integrador RK4 paso fijo (con substeps en reentrada) acoplado a OrbitalEngine64 | P0 | 24 | 5 | Backlog | `TECH-006`, `TECH-010` |
| [`TECH-013`](#tech-013) | Technical Issue | `FEAT-06` | Implementar solver predictivo asíncrono RK45 adaptativo para maniobras con CancellationToken en _ExitTree() | P0 | 24 | 8 | Backlog | `TECH-012` |
| [`US-005`](#us-005) | User Story | `FEAT-06` | Acelerar el tiempo hasta 100.000x con frenado automático en SOI y boil-off analítico sin aliasing | P0 | 24 | 8 | Backlog | `TECH-006`, `TECH-011` |
| [`US-006`](#us-006) | User Story | `FEAT-06` | Guardar y cargar misiones en cualquier punto (tránsito orbital y superficie rotante) con quicksave F5/F9 | P1 | 20 | 5 | Backlog | `TECH-007`, `TECH-011`, `US-005` |
| [`QA-004`](#qa-004) | QA Task | `FEAT-06` | QA Sprint 3: Pruebas de Time Warp 100.000x, eclipses, recarga AssemblyLoadContext y corrupción de saves | P0 | 10 | 3 | Backlog | `TECH-013`, `US-005`, `US-006` |

#### Sprint 4 (`104 h` | QA: `14 h` | Features: `FEAT-07`)

| ID | Tipo | Feature | Título | Prio | Horas | SP | Estado | Dependencias |
| :--- | :--- | :---: | :--- | :-: | :-: | :-: | :-: | :--- |
| [`US-007`](#us-007) | User Story | `FEAT-07` | Navegar con un Navball 3D (100 % C#) con vectores orbitales y conmutador Superficie/Órbita/Objetivo | P0 | 24 | 5 | Backlog | `US-004` |
| [`US-008`](#us-008) | User Story | `FEAT-07` | Planificar transferencias Tierra–Luna en MapView 3D con nodos de maniobra interactivos de 6 ejes | P0 | 34 | 8 | Backlog | `TECH-013`, `US-007` |
| [`US-009`](#us-009) | User Story | `FEAT-07` | Recibir telemetría y alertas de ingeniería en vivo volando 3 naves JSON de referencia | P1 | 20 | 5 | Backlog | `US-003`, `US-007`, `US-008` |
| [`QA-005`](#qa-005) | QA Task | `FEAT-07` | QA Sprint 4: Prueba E2E completa Tierra -> Luna Procedural -> Tierra y auditoría de recursos | P0 | 14 | 5 | Backlog | `US-009` |
| [`GATE-02`](#gate-02) | Gate | `FEAT-07` | Gate Go/No-Go #2: evaluación de jugabilidad real del ciclo orbital antes de construir el VAB | P0 | 12 | 3 | Backlog | `QA-005` |

---

### 3.3 `M1B` — M1B — Fase 1B: Polo Sur Lunar Real (LRO LOLA + Horizon-Map) (`136 h` | QA: `12 h`)

**Épica:** `EP-03` — Reemplazar la zona polar procedural por topografía real escalada 1:5 de Shackleton/Connecting Ridge C1 con sombras PSR realistas y anclaje estable.  
**Criterio de Salida:** Alunizaje estable en parche real LOLA 1:5 (Shackleton/C1) con Horizon-Map 8 acimuts, Ground Clamps, VRAM <= 4,8 GB y QA-006 aprobada

#### Sprint 5 (`136 h` | QA: `12 h` | Features: `FEAT-08`, `FEAT-09`)

| ID | Tipo | Feature | Título | Prio | Horas | SP | Estado | Dependencias |
| :--- | :--- | :---: | :--- | :-: | :-: | :-: | :-: | :--- |
| [`TECH-014`](#tech-014) | Technical Issue | `FEAT-08` | Pipeline Python 3.12 (rasterio/pyproj/numpy/scipy) para ingestar y escalar DEM LRO LOLA 1:5 en X/Y/Z | P0 | 28 | 8 | Backlog | `GATE-02` |
| [`TECH-015`](#tech-015) | Technical Issue | `FEAT-08` | Hornear vectorizadamente Horizon-Map de 8 acimuts (2xRGBA8, 20-25 m/px, <= 32 MB BC7/KTX2) | P0 | 26 | 8 | Backlog | `TECH-014` |
| [`TECH-016`](#tech-016) | Technical Issue | `FEAT-09` | Integrar parche polar LOLA 16-bit en PlanetQuadtreeLOD con blending sin costuras y ConcavePolygonShape3D | P0 | 28 | 8 | Backlog | `TECH-014`, `TECH-009` |
| [`US-010`](#us-010) | User Story | `FEAT-09` | Visualizar cimas iluminadas y cráteres PSR en oscuridad realista con Horizon-Map Self-Shadowing | P0 | 24 | 8 | Backlog | `TECH-015`, `TECH-016` |
| [`US-011`](#us-011) | User Story | `FEAT-09` | Alunizar y permanecer anclado sin deslizar en pendientes polares reales mediante Ground Clamps | P1 | 18 | 5 | Backlog | `TECH-016`, `US-010`, `TECH-011` |
| [`QA-006`](#qa-006) | QA Task | `FEAT-09` | QA Sprint 5: Auditoría geodésica LOLA 1:5, sombras PSR 360°, Ground Clamps y presupuesto VRAM <= 4,8 GB | P0 | 12 | 3 | Backlog | `US-011` |

---

### 3.4 `M2` — M2 — Fase 2: VAB 15 Piezas, Materiales Core y Producto 1.0 (`686 h` | QA: `144 h`)

**Épica:** `EP-04` — Entregar un Producto 1.0 completo, pulido y validado con playtesters externos centrado en diseño modular, ciencia de materiales core y Ascenso Directo lunar.  
**Criterio de Salida:** Go/No-Go #3 / Release Producto 1.0: Campaña completa de Ascenso Directo Tierra-Luna-Tierra a 60 FPS en RTX 3050, validada por QA-007..QA-012 y playtesters

#### Sprint 6 (`136 h` | QA: `14 h` | Features: `FEAT-10`)

| ID | Tipo | Feature | Título | Prio | Horas | SP | Estado | Dependencias |
| :--- | :--- | :---: | :--- | :-: | :-: | :-: | :-: | :--- |
| [`TECH-017`](#tech-017) | Technical Issue | `FEAT-10` | Implementar VabPartGraph 100 % C# (grafo de piezas, anclajes y serialización bidireccional JSON v1) | P0 | 28 | 8 | Backlog | `TECH-007`, `QA-006` |
| [`US-012`](#us-012) | User Story | `FEAT-10` | Ensamblar cohetes multietapa en el VAB 3D con snap points, simetría radial y gestor de staging | P0 | 36 | 13 | Backlog | `TECH-017` |
| [`US-013`](#us-013) | User Story | `FEAT-10` | Deshacer/rehacer cambios en el VAB, guardar planos y generar cofias procedurales | P0 | 28 | 8 | Backlog | `US-012` |
| [`US-014`](#us-014) | User Story | `FEAT-10` | Consultar en vivo en el VAB Δv, TWR, vectores 3D de CG/CP y alertas de ingeniería | P0 | 30 | 8 | Backlog | `US-012`, `TECH-010` |
| [`QA-007`](#qa-007) | QA Task | `FEAT-10` | QA Sprint 6: Fuzzing de Undo/Redo, edge cases de simetría/cofias y paridad calculadora VAB vs vuelo | P0 | 14 | 5 | Backlog | `US-013`, `US-014` |

#### Sprint 7 (`138 h` | QA: `14 h` | Features: `FEAT-11`)

| ID | Tipo | Feature | Título | Prio | Horas | SP | Estado | Dependencias |
| :--- | :--- | :---: | :--- | :-: | :-: | :-: | :-: | :--- |
| [`TECH-018`](#tech-018) | Technical Issue | `FEAT-11` | Definir catálogo acotado de 12–15 piezas funcionales del Capítulo 1 en JSON (data-driven) | P0 | 32 | 8 | Backlog | `TECH-017`, `TECH-005` |
| [`US-015`](#us-015) | User Story | `FEAT-11` | Elegir entre 3 propelentes core (APCP, Kerolox, Hydrolox) con densidades reales y boil-off criogénico | P0 | 30 | 8 | Backlog | `TECH-018`, `US-005` |
| [`US-016`](#us-016) | User Story | `FEAT-11` | Seleccionar entre 4 aleaciones estructurales (304L, 301 FH, Al 2219, Al-Li 2195 + FSW) y 2 TPS | P0 | 32 | 8 | Backlog | `TECH-018`, `US-003` |
| [`US-017`](#us-017) | User Story | `FEAT-11` | Gestionar presupuesto, límite de masa en plataforma y progresión por hitos de vuelo | P0 | 30 | 8 | Backlog | `US-015`, `US-016` |
| [`QA-008`](#qa-008) | QA Task | `FEAT-11` | QA Sprint 7: Pruebas de balance económico, anti-exploits SSTO/boosters, boil-off y destrucción TPS | P0 | 14 | 5 | Backlog | `US-017` |

#### Sprint 8 (`150 h` | QA: `14 h` | Features: `FEAT-12`)

| ID | Tipo | Feature | Título | Prio | Horas | SP | Estado | Dependencias |
| :--- | :--- | :---: | :--- | :-: | :-: | :-: | :-: | :--- |
| [`TECH-019`](#tech-019) | Technical Issue | `FEAT-12` | Modelar en Blender (.glb en Git LFS) las 12–15 piezas del VAB y plataforma de lanzamiento | P1 | 52 | 13 | Backlog | `TECH-018` |
| [`TECH-020`](#tech-020) | Technical Issue | `FEAT-12` | Pipeline de texturas PBR (Material Maker / Krita) en KTX2/BC7 respetando techo de 6 GB VRAM | P1 | 30 | 8 | Backlog | `TECH-019`, `US-016` |
| [`US-018`](#us-018) | User Story | `FEAT-12` | Ver plumas de motor adaptativas a la presión atmosférica y plasma de reentrada ligado a Sutton-Graves | P1 | 30 | 8 | Backlog | `TECH-019`, `US-003` |
| [`US-019`](#us-019) | User Story | `FEAT-12` | Escuchar audio dinámico con atenuación real en vacío, viento Max-Q, staging y alarmas de ingeniería | P2 | 24 | 5 | Backlog | `US-018` |
| [`QA-009`](#qa-009) | QA Task | `FEAT-12` | QA Sprint 8: Auditoría visual .glb, colisionadores Jolt, VRAM KTX2 (< 350 MB), VFX >= 60 FPS y audio | P1 | 14 | 5 | Backlog | `TECH-020`, `US-018`, `US-019` |

#### Sprint 9 (`134 h` | QA: `14 h` | Features: `FEAT-13`)

| ID | Tipo | Feature | Título | Prio | Horas | SP | Estado | Dependencias |
| :--- | :--- | :---: | :--- | :-: | :-: | :-: | :-: | :--- |
| [`US-020`](#us-020) | User Story | `FEAT-13` | Completar 3 misiones tutorial progresivas (Suborbital/Max-Q, Órbita LEO, Ascenso Directo Lunar) | P0 | 40 | 13 | Backlog | `US-014`, `US-017`, `US-018` |
| [`US-021`](#us-021) | User Story | `FEAT-13` | Elegir escala 1:5 o 1:1 al crear campaña, recibir diagnóstico de fallos y revertir en 1 clic | P1 | 32 | 8 | Backlog | `US-020`, `US-006` |
| [`TECH-021`](#tech-021) | Technical Issue | `FEAT-13` | Calibración fina de campaña 1:5 (economía, masas secas y márgenes Δv) y congelación de balance | P0 | 26 | 8 | Backlog | `US-017`, `US-020` |
| [`TECH-022`](#tech-022) | Technical Issue | `FEAT-13` | Optimizar CPU/GC .NET (VS 2026 Diagnostic Tools) y VRAM para 60 FPS estables en RTX 3050 / 16 GB RAM | P1 | 22 | 5 | Backlog | `US-018`, `US-021` |
| [`QA-010`](#qa-010) | QA Task | `FEAT-13` | QA Sprint 9: Validación de 3 misiones tutorial, flujos de fallo, preset 1:1 y perfilado GC Gen2 | P0 | 14 | 5 | Backlog | `TECH-021`, `TECH-022` |

#### Sprint 10 (`128 h` | QA: `88 h` | Features: `FEAT-14`)

| ID | Tipo | Feature | Título | Prio | Horas | SP | Estado | Dependencias |
| :--- | :--- | :---: | :--- | :-: | :-: | :-: | :-: | :--- |
| [`QA-011`](#qa-011) | QA Task | `FEAT-14` | QA Release Candidate: regresión integral (1:5 y 1:1), soak test de 60 min y verificación de build limpia | P0 | 36 | 8 | Backlog | `QA-010` |
| [`TECH-023`](#tech-023) | Technical Issue | `FEAT-14` | Exportación y empaquetado automatizado Windows x64 (Godot 4.7.2 .NET Release) | P1 | 20 | 5 | Backlog | `QA-011` |
| [`QA-012`](#qa-012) | QA Task | `FEAT-14` | QA de Playtesting Externo (5+ sesiones), triage de severidad y verificación de parches críticos | P0 | 52 | 13 | Backlog | `TECH-023` |
| [`GATE-03`](#gate-03) | Gate | `FEAT-14` | Gate Go/No-Go #3 y Release Producto 1.0 (v1.0.0 — Capítulo 1 Completo) | P0 | 20 | 5 | Backlog | `QA-012` |

---

### 3.5 `M3` — M3 — Cap. 2 / Fase 3: Docking, EVA, Propulsión Avanzada y Ensayos (`1.180 h` | QA: `80 h`)

**Épica:** `EP-05` — Habilitar misiones tipo LOR/ensamblaje en órbita lunar, actividades extravehiculares y calificación física avanzada tras aprobar Go/No-Go #3.  
**Criterio de Salida:** Docking en LLO con estaciones asimétricas (tensor 3x3), EVA operativa, 5 propelentes/5 ciclos, banco de ensayos y QA-013 aprobada

#### Sprint 11 (`460 h` | QA: `0 h` | Features: `FEAT-15`)

| ID | Tipo | Feature | Título | Prio | Horas | SP | Estado | Dependencias |
| :--- | :--- | :---: | :--- | :-: | :-: | :-: | :-: | :--- |
| [`EPIC-001`](#epic-001) | Epic | `FEAT-15` | Épica: Rendezvous orbital, Docking físico en Jolt y diagonalización de tensor de inercia 3x3 | P2 | 260 | 21 | Backlog | `GATE-03` |
| [`EPIC-002`](#epic-002) | Epic | `FEAT-15` | Épica: Sistema de EVA (astronautas con jetpack RCS 6DOF, escaleras y caminatas lunares) | P2 | 200 | 21 | Backlog | `EPIC-001` |

#### Sprint 12 (`720 h` | QA: `80 h` | Features: `FEAT-16`)

| ID | Tipo | Feature | Título | Prio | Horas | SP | Estado | Dependencias |
| :--- | :--- | :---: | :--- | :-: | :-: | :-: | :-: | :--- |
| [`EPIC-003`](#epic-003) | Epic | `FEAT-16` | Épica: Expansión a 5 propelentes (+Hipergólicos, +Methalox con criorefrigerador 90 K) y 5 ciclos de motor | P2 | 240 | 21 | Backlog | `GATE-03` |
| [`EPIC-004`](#epic-004) | Epic | `FEAT-16` | Épica: Materiales avanzados (trampa del titanio Ti-6Al-4V, CFRP, 316L, refractarios y TPS TUFROC/RCC) | P2 | 180 | 13 | Backlog | `EPIC-003` |
| [`EPIC-005`](#epic-005) | Epic | `FEAT-16` | Épica: Banco de ensayos estáticos, criogénicos y suborbitales para calificación física | P2 | 220 | 21 | Backlog | `EPIC-003`, `EPIC-004` |
| [`QA-013`](#qa-013) | QA Task | `FEAT-16` | QA Milestone M3: Pruebas de Docking asimétrico (tensor 3x3), EVA orbital/lunar y matriz metalúrgica | P1 | 80 | 13 | Backlog | `EPIC-002`, `EPIC-005` |

---

### 3.6 `M4` — M4 — Cap. 2 / Fase 4: Base Lunar, Energía, Radiación y ECLSS (`1.500 h` | QA: `100 h`)

**Épica:** `EP-06` — Construir el motor de simulación de bases lunares bajo Time Warp con generación energética polar/nuclear, dosimetría y soporte vital cerrado NASA BVAD.  
**Criterio de Salida:** Base polar autosostenible con LunarBaseCatchUpSim, 40 kW FSP/torres solares, dosimetría GCR/SPE, ECLSS BVAD y QA-014 aprobada

#### Sprint 13 (`680 h` | QA: `0 h` | Features: `FEAT-17`)

| ID | Tipo | Feature | Título | Prio | Horas | SP | Estado | Dependencias |
| :--- | :--- | :---: | :--- | :-: | :-: | :-: | :-: | :--- |
| [`EPIC-006`](#epic-006) | Epic | `FEAT-17` | Épica: LunarBaseCatchUpSim (SimCore v2.0 con load shedding) y hábitats inflables tipo TransHab | P2 | 360 | 21 | Backlog | `QA-013` |
| [`EPIC-007`](#epic-007) | Epic | `FEAT-17` | Épica: Red energética lunar (torres solares polares 2 m, wadis térmicos ~25 W/m2 y reactor FSP 40 kW) | P2 | 320 | 21 | Backlog | `EPIC-006`, `US-010` |

#### Sprint 14 (`820 h` | QA: `100 h` | Features: `FEAT-18`)

| ID | Tipo | Feature | Título | Prio | Horas | SP | Estado | Dependencias |
| :--- | :--- | :---: | :--- | :-: | :-: | :-: | :-: | :--- |
| [`EPIC-008`](#epic-008) | Epic | `FEAT-18` | Épica: Dosimetría de radiación lunar (GCR 1.369 uSv/d, alertas SPE 30 min) y blindaje de agua/regolito | P2 | 300 | 21 | Backlog | `EPIC-006` |
| [`EPIC-009`](#epic-009) | Epic | `FEAT-18` | Épica: Soporte vital cerrado ECLSS (NASA BVAD) Tiers 1-3: O2, CO2, H2O 98 % BPA, Sabatier, Bosch y cultivos | P2 | 420 | 21 | Backlog | `EPIC-006`, `EPIC-007` |
| [`QA-014`](#qa-014) | QA Task | `FEAT-18` | QA Milestone M4: Estrés de LunarBaseCatchUpSim (30 días), fallos en cascada, SPE 30 min y balances BVAD | P1 | 100 | 13 | Backlog | `EPIC-008`, `EPIC-009` |

---

### 3.7 `M5` — M5 — Cap. 2 / Fase 5: Rovers, Terramecánica, ISRU y Puerto Espacial (`1.620 h` | QA: `120 h`)

**Épica:** `EP-07` — Cerrar el bucle logístico Tierra–Luna produciendo agua, oxígeno, materiales constructivos y propelente in situ para romper la barrera de 167 t/t.  
**Criterio de Salida:** Bucle industrial cerrado en la Luna (minería PSR/ilmenita/FFC/MOE, Lunamer/sinterización, repostaje local) y QA-015 aprobada

#### Sprint 15 (`700 h` | QA: `0 h` | Features: `FEAT-19`)

| ID | Tipo | Feature | Título | Prio | Horas | SP | Estado | Dependencias |
| :--- | :--- | :---: | :--- | :-: | :-: | :-: | :-: | :--- |
| [`EPIC-010`](#epic-010) | Epic | `FEAT-19` | Épica: Rovers lunares con terramecánica de regolito y degradación por polvo electrostático/abrasivo | P3 | 360 | 21 | Backlog | `QA-014` |
| [`EPIC-011`](#epic-011) | Epic | `FEAT-19` | Épica: Excavación sin vóxeles, sinterización solar 3D y hormigón geopolímero Lunamer (98 % regolito) | P3 | 340 | 21 | Backlog | `EPIC-008`, `EPIC-010` |

#### Sprint 16 (`920 h` | QA: `120 h` | Features: `FEAT-20`)

| ID | Tipo | Feature | Título | Prio | Horas | SP | Estado | Dependencias |
| :--- | :--- | :---: | :--- | :-: | :-: | :-: | :-: | :--- |
| [`EPIC-012`](#epic-012) | Epic | `FEAT-20` | Épica: Cadenas químicas ISRU (hielo PSR 30 K, ilmenita, carbotérmica, FFC-Cambridge y MOE) | P3 | 440 | 21 | Backlog | `EPIC-009`, `EPIC-010` |
| [`EPIC-013`](#epic-013) | Epic | `FEAT-20` | Épica: Puerto Espacial Lunar autosuficiente (licuefacción, repostaje local y cierre logístico Tierra-Luna) | P3 | 360 | 21 | Backlog | `EPIC-011`, `EPIC-012` |
| [`QA-015`](#qa-015) | QA Task | `FEAT-20` | QA Milestone M5: Pruebas integrales de rovers, polvo, construcción local, ISRU y ciclo de Puerto Espacial | P1 | 120 | 13 | Backlog | `EPIC-013` |

---

## 4. Matriz Resumen de Cobertura QA (`QA-001`..`QA-015`)

| ID QA | Sprint | Milestone | Feature | Enfoque de Validación | Horas | Prio |
| :--- | :---: | :---: | :---: | :--- | :-: | :-: |
| [`QA-001`](#qa-001) | Sprint 0 | `M0` | `FEAT-03` | QA Sprint 0: Plan maestro de QA, auditoría de suite NASA/1:5, validación de pivote Jolt y perfilado GC | 10 h | P0 |
| [`QA-002`](#qa-002) | Sprint 1 | `M1A` | `FEAT-04` | QA Sprint 1: Auditoría de terreno esférico, costuras LOD, BVH < 4 ms y presupuesto VRAM en RenderDoc | 12 h | P0 |
| [`QA-003`](#qa-003) | Sprint 2 | `M1A` | `FEAT-05` | QA Sprint 2: Pruebas aerodinámicas 360°, oclusión de cofias, 20 switches Jolt<->On-Rails y saturación RCS | 12 h | P0 |
| [`QA-004`](#qa-004) | Sprint 3 | `M1A` | `FEAT-06` | QA Sprint 3: Pruebas de Time Warp 100.000x, eclipses, recarga AssemblyLoadContext y corrupción de saves | 10 h | P0 |
| [`QA-005`](#qa-005) | Sprint 4 | `M1A` | `FEAT-07` | QA Sprint 4: Prueba E2E completa Tierra -> Luna Procedural -> Tierra y auditoría de recursos | 14 h | P0 |
| [`QA-006`](#qa-006) | Sprint 5 | `M1B` | `FEAT-09` | QA Sprint 5: Auditoría geodésica LOLA 1:5, sombras PSR 360°, Ground Clamps y presupuesto VRAM <= 4,8 GB | 12 h | P0 |
| [`QA-007`](#qa-007) | Sprint 6 | `M2` | `FEAT-10` | QA Sprint 6: Fuzzing de Undo/Redo, edge cases de simetría/cofias y paridad calculadora VAB vs vuelo | 14 h | P0 |
| [`QA-008`](#qa-008) | Sprint 7 | `M2` | `FEAT-11` | QA Sprint 7: Pruebas de balance económico, anti-exploits SSTO/boosters, boil-off y destrucción TPS | 14 h | P0 |
| [`QA-009`](#qa-009) | Sprint 8 | `M2` | `FEAT-12` | QA Sprint 8: Auditoría visual .glb, colisionadores Jolt, VRAM KTX2 (< 350 MB), VFX >= 60 FPS y audio | 14 h | P1 |
| [`QA-010`](#qa-010) | Sprint 9 | `M2` | `FEAT-13` | QA Sprint 9: Validación de 3 misiones tutorial, flujos de fallo, preset 1:1 y perfilado GC Gen2 | 14 h | P0 |
| [`QA-011`](#qa-011) | Sprint 10 | `M2` | `FEAT-14` | QA Release Candidate: regresión integral (1:5 y 1:1), soak test de 60 min y verificación de build limpia | 36 h | P0 |
| [`QA-012`](#qa-012) | Sprint 10 | `M2` | `FEAT-14` | QA de Playtesting Externo (5+ sesiones), triage de severidad y verificación de parches críticos | 52 h | P0 |
| [`QA-013`](#qa-013) | Sprint 12 | `M3` | `FEAT-16` | QA Milestone M3: Pruebas de Docking asimétrico (tensor 3x3), EVA orbital/lunar y matriz metalúrgica | 80 h | P1 |
| [`QA-014`](#qa-014) | Sprint 14 | `M4` | `FEAT-18` | QA Milestone M4: Estrés de LunarBaseCatchUpSim (30 días), fallos en cascada, SPE 30 min y balances BVAD | 100 h | P1 |
| [`QA-015`](#qa-015) | Sprint 16 | `M5` | `FEAT-20` | QA Milestone M5: Pruebas integrales de rovers, polvo, construcción local, ISRU y ciclo de Puerto Espacial | 120 h | P1 |

---

## 5. Especificaciones Corporativas Autocontenidas (`77 Ítems` — Paridad 100 % con GitHub Issues)

> Cada ficha contiene todo el contexto técnico, arquitectónico, matemático, funcional, de alcance, riesgos y verificación necesario para tomar el ítem y comenzar a trabajar de inmediato sin ambigüedades.

### Milestone `M0` — M0 — Fase 0: Fundamentos, SimCore net8.0 y Go/No-Go #1

<a id="tech-001"></a>
#### [TECH-001] Instalar entorno local (.NET 8.0 SDK, Godot 4.7.2 .NET) y verificar debugging C# sin trampa _console.exe

| Campo | Valor |
| :--- | :--- |
| **ID** | `TECH-001` |
| **Tipo** | Technical Issue |
| **Épica** | EP-01 — Cimientos de Ingeniería, SimCore net8.0 y Calibración Física 1:5 |
| **Feature** | FEAT-01 — Entorno Local, Solución .NET 8.0 y Gobierno Arquitectónico |
| **Milestone / Sprint** | `M0` / Sprint 0 |
| **Prioridad / Estado** | `P0` / `Ready` |
| **Estimación / SP** | `6 h` / `2 SP` |
| **Dependencias** | Ninguna |
| **Labels** | `P0-critico`, `tipo:tech-issue`, `fase-0`, `area:devops-setup` |

##### Contexto de Negocio y Técnico
Todo el proyecto Explorador Espacial se ejecuta sobre un stack 100 % C# (net8.0) en Godot 4.7.2 (.NET) sobre hardware real específico (Windows 11 Pro x64, AMD Ryzen 5 5500 6C/12T, 16 GB RAM, NVIDIA RTX 3050 6 GB VRAM con Vulkan 1.4.341). Aunque la PC ya dispone de .NET 10.0.401 SDK, el host nativo `hostfxr` de Godot 4.7.2 exige explícitamente el SDK/runtime `.NET 8.0 (LTS)` para arrancar ensamblados gestionados. Además, existe una trampa clásica de Windows al depurar Godot 4 .NET (`_console.exe` actúa como wrapper padre e impide que frenen los breakpoints) y una extensión obsoleta de VS Code (`neikeq.godot-csharp-vscode`, exclusiva de Godot 3 Mono) que rompe compilación y debugging. Este ítem habilita el entorno reproducible de `FEAT-01` para desbloquear `TECH-002` y toda la Fase 0.

##### Especificación Detallada
Configurar y validar el entorno local de desarrollo C# + Godot 4.7.2 .NET bajo Windows PowerShell 5.1 sin instalar herramientas prohibidas de Nivel 3 ni bloat innecesario en 16 GB de RAM:

### 1. SDK .NET 8.0 LTS en convivencia con .NET 10.0.401
- Instalar `Microsoft.DotNet.SDK.8` vía `winget install --id Microsoft.DotNet.SDK.8 --accept-package-agreements --accept-source-agreements`.
- Verificar coexistencia en nueva terminal PowerShell mediante `dotnet --list-sdks` (`8.0.xxx` y `10.0.401` bajo `C:\Program Files\dotnet\sdk`).

### 2. Godot 4.7.2 Edición .NET (Windows x64)
- Descomprimir `Godot_v4.7.2-stable_mono_win64.zip` en ruta corta sin espacios ni acentos: `C:\Dev\Godot\Godot_v4.7.2-stable_mono_win64\`.
- Confirmar presencia de `Godot_v4.7.2-stable_mono_win64.exe`, `Godot_v4.7.2-stable_mono_win64_console.exe` y carpeta `GodotSharp/`.
- Validar detección de **Vulkan 1.4** sobre NVIDIA RTX 3050 (6 GB VRAM) con renderizador **Forward+**.

### 3. Configuración del IDE y regla anti-trampa `_console.exe`
- **Opción A (Recomendada — Visual Studio Community 2026 `18.10.3`):** confirmar workload *Desarrollo de escritorio de .NET*, configurar `Editor → Editor Settings → Dotnet → Editor → External Editor = Visual Studio` y crear perfil `src/GodotGame/Properties/launchSettings.json` con `executablePath = C:\Dev\Godot\Godot_v4.7.2-stable_mono_win64\Godot_v4.7.2-stable_mono_win64.exe`, `commandLineArgs = "--path . --verbose"`, `nativeDebugging = false`. VS 2026 habilita **Diagnostic Tools** nativos para perfilar GC/heap `.NET` (invisible al profiler interno de Godot).
- **Opción B (Liviana — VS Code `1.148.0`):** instalar únicamente `ms-dotnettools.csdevkit` y opcionalmente `woberg.godot-dotnet-tools`. **PROHIBIDO** instalar `neikeq.godot-csharp-vscode`. Configurar `.vscode/tasks.json` (`dotnet build`) y `.vscode/launch.json` (`type: coreclr`) apuntando SIEMPRE al `.exe` GUI (NUNCA `_console.exe`).

### 4. Prueba de humo de Breakpoint C#
- Crear escena temporal `TestBoot.tscn` con nodo raíz y script `TestBoot.cs`, colocar breakpoint en `public override void _Ready()`, lanzar con `F5` desde el IDE elegido e inspeccionar variables locales.

### 5. Disciplina de Hardware (Nivel 3 Prohibido)
- Prohibido instalar en Sprint 0: `SCons`, `godot-cpp`, `CMake`, `Ninja`, `Zylann/godot_voxel`, `QGIS_LTR`, `neikeq.godot-csharp-vscode`, `Docker`. Mantener consumo de disco del stack `< 3 GB`.

##### Plan de Implementación
1. Ejecutar `winget install --id Microsoft.DotNet.SDK.8 --accept-package-agreements --accept-source-agreements` en PowerShell 5.1 y verificar `dotnet --list-sdks` en sesión nueva.
2. Descargar y descomprimir `Godot_v4.7.2-stable_mono_win64.zip` en `C:\Dev\Godot\Godot_v4.7.2-stable_mono_win64\`, verificando ejecutables y `GodotSharp/`.
3. Verificar en el Project Manager de Godot 4.7.2 que se inicializa el backend Vulkan Forward+ sobre la RTX 3050 sin errores de driver.
4. Configurar el perfil de lanzamiento en Visual Studio 2026 (`launchSettings.json`) o VS Code (`.vscode/tasks.json` + `.vscode/launch.json` `coreclr`) apuntando estrictamente a `Godot_v4.7.2-stable_mono_win64.exe`.
5. Ejecutar prueba de depuración `F5` sobre una escena mínima `TestBoot.tscn` / `TestBoot.cs`, comprobar parada exacta en `_Ready()`, inspeccionar stack/locales y auditar ausencia de herramientas prohibidas de Nivel 3.

##### Alcance
- **Qué entra (In Scope):**
  - Instalación de `.NET 8.0 SDK (LTS)` en paralelo a `.NET 10.0.401`.
  - Instalación portable de `Godot_v4.7.2-stable_mono_win64` en `C:\Dev\Godot\`.
  - Configuración de debugging C# en VS 2026 y/o VS Code (`ms-dotnettools.csdevkit`).
  - Verificación práctica de breakpoint activo en `_Ready()` y detección Vulkan 1.4.
- **Qué queda fuera (Out of Scope):**
  - Compilación custom de Godot en C++ (`SCons`, `godot-cpp`, `precision=double`, `godot_voxel`).
  - Instalación de herramientas de fases posteriores (`Blender`, `Krita`, `Audacity`, `RenderDoc`, `tools/.venv` Python LOLA).
  - Creación de la solución definitiva `ExploradorEspacial.sln` (cubierta en `TECH-002`).

##### Entregables
- Instalación funcional de `.NET 8.0 SDK` verificada vía `dotnet --list-sdks`.
- Instalación portable en `C:\Dev\Godot\Godot_v4.7.2-stable_mono_win64\`.
- Configuración de depuración (`src/GodotGame/Properties/launchSettings.json` o `.vscode/launch.json` + `.vscode/tasks.json`).
- Evidencia de verificación (captura/log de `dotnet --list-sdks`, salida Vulkan y parada de breakpoint en `_Ready()`).

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Apuntar el lanzador del IDE a `Godot_v4.7.2-stable_mono_win64_console.exe`, provocando que el debugger se adjunte al wrapper y nunca frene en breakpoints C#. | Fijar explícitamente `Godot_v4.7.2-stable_mono_win64.exe` en `launchSettings.json` / `launch.json` y validarlo con breakpoint real en `_Ready()` como criterio de salida obligatorio. |
| Instalar `neikeq.godot-csharp-vscode` (Godot 3 Mono) rompiendo la detección de proyectos `.NET 8.0` en VS Code. | Auditar `code --list-extensions` confirmando presencia exclusiva de `ms-dotnettools.csdevkit` (y opcionalmente `woberg.godot-dotnet-tools`) y ausencia total de `neikeq.godot-csharp-vscode`. |
| Saturación de los 16 GB de RAM al abrir VS 2026 + Godot + navegadores pesados simultáneamente. | Documentar disciplina de memoria (cerrar navegadores pesados/herramientas externas al depurar) y mantener alternativa liviana de VS Code configurada. |

##### Criterios de Aceptación
- [ ] `dotnet --list-sdks` en una sesión nueva de PowerShell 5.1 lista simultáneamente `8.0.x` y `10.0.401` bajo `C:\Program Files\dotnet\sdk` con código de salida `0`.
- [ ] `C:\Dev\Godot\Godot_v4.7.2-stable_mono_win64\Godot_v4.7.2-stable_mono_win64.exe` arranca correctamente, reporta backend `Vulkan 1.4` sobre NVIDIA RTX 3050 (6 GB VRAM) y compila scripts C# sin errores de `hostfxr`.
- [ ] Al iniciar depuración (`F5`) desde Visual Studio 2026 o VS Code apuntando al ejecutable GUI (nunca `_console.exe`), un breakpoint en `TestBoot._Ready()` frena exactamente en la línea esperada permitiendo inspeccionar variables locales.
- [ ] Auditoría del entorno confirma `0` herramientas prohibidas de Nivel 3 instaladas (`neikeq.godot-csharp-vscode`, `SCons`, `godot-cpp`, `godot_voxel`, `QGIS_LTR`, `Docker`) y consumo total del stack `< 3 GB` en disco.

##### Verificación QA
Verificación manual guiada durante `QA-001` adjuntando salida textual de `dotnet --list-sdks`, `code --list-extensions` (si aplica), log de arranque Vulkan de Godot 4.7.2 y captura de parada en breakpoint C#.

##### Referencias
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 5: Auditoría de Tu Dispositivo y Guía Exacta de Instalación)`
- `docs/backlog/SPRINT_0_DETALLADO.md (Sección 1 y Sección 2: Pasos 2.1 a 2.5)`
- `docs/backlog/DOR_Y_DOD.md (Sección 4: Presupuesto de hardware objetivo)`

---

<a id="tech-002"></a>
#### [TECH-002] Inicializar solución ExploradorEspacial.sln (SimCore net8.0, SimCore.Tests xUnit, GodotGame), Git LFS y ADRs

| Campo | Valor |
| :--- | :--- |
| **ID** | `TECH-002` |
| **Tipo** | Technical Issue |
| **Épica** | EP-01 — Cimientos de Ingeniería, SimCore net8.0 y Calibración Física 1:5 |
| **Feature** | FEAT-01 — Entorno Local, Solución .NET 8.0 y Gobierno Arquitectónico |
| **Milestone / Sprint** | `M0` / Sprint 0 |
| **Prioridad / Estado** | `P0` / `Ready` |
| **Estimación / SP** | `10 h` / `3 SP` |
| **Dependencias** | `TECH-001` |
| **Labels** | `P0-critico`, `tipo:tech-issue`, `fase-0`, `area:devops-setup`, `area:simcore`, `area:godot` |

##### Contexto de Negocio y Técnico
El simulador requiere desacoplar completamente la matemática aeroespacial de 64 bits del motor Godot 4.7.2 para ejecutar regresiones unitarias `xUnit` en `< 1 s`, eliminar la frontera C# ↔ GDScript (sin boxing `Variant` ni duplicación de tipos) y garantizar trazabilidad de las 6 decisiones arquitectónicas fundacionales que protegen el proyecto de sobre-ingeniería y deuda técnica. `TECH-002` construye el esqueleto de repositorio de `FEAT-01` sobre el entorno validado en `TECH-001`, desbloqueando en paralelo todos los módulos de `SimCore` (`TECH-003`..`TECH-007`).

##### Especificación Detallada
Inicializar la solución multi-proyecto `ExploradorEspacial.sln` (`100 % C#`, `net8.0`), configurar Jolt Physics en `project.godot`, activar Git LFS en `.gitattributes` y formalizar los 6 registros de decisión arquitectónica (`ADR-001`..`ADR-006`).

### 1. Estructura exacta de proyectos y carpetas
- `ExploradorEspacial.sln` en la raíz del repositorio.
- `src/SimCore/SimCore.csproj`: Class Library pura (`<TargetFramework>net8.0</TargetFramework>`, `<Nullable>enable</Nullable>`, `<ImplicitUsings>disable</ImplicitUsings>`, `<TreatWarningsAsErrors>true</TreatWarningsAsErrors>`), **CERO referencias** a `GodotSharp` o SDK de Godot. Carpetas base: `Math/` (`Vector3D` `readonly struct double`, `QuaternionD`, `PhysicalConstants`), `Config/`, `Atmosphere/`, `Propulsion/`, `Thermal/`, `Orbital/`, `Persistence/`.
- `src/SimCore.Tests/SimCore.Tests.csproj`: proyecto `xUnit` (`<TargetFramework>net8.0</TargetFramework>`) con `<ProjectReference Include="..\SimCore\SimCore.csproj" />` y un test base de `Vector3D`/`PhysicalConstants` validando ejecución en `< 1 s`.
- `src/GodotGame/`: proyecto Godot 4.7.2 `.NET` (renderizador **Forward+ Vulkan**) con `GodotGame.csproj` (`<TargetFramework>net8.0</TargetFramework>`) referenciando `..\SimCore\SimCore.csproj` y carpetas `Core/`, `Scenes/`, `Data/`.
- `tools/` (directorio reservado para pipeline Python 3.12 en Fase 1B) y `docs/adr/`.

### 2. Parámetros obligatorios en `src/GodotGame/project.godot`
- `physics/3d/physics_engine="Jolt Physics"`
- `physics/jolt_physics_3d/limits/max_linear_velocity=5000.0` (evita el frenado fantasma del límite por defecto `500.0 m/s` en staging supersónico).
- `physics/common/physics_ticks_per_second=60` (paso fijo determinista para `_PhysicsProcess`/`_IntegrateForces`).

### 3. Git LFS (`.gitattributes`)
- Ejecutar `git lfs install` y crear `.gitattributes` rastreando binarios pesados: `*.glb`, `*.ktx2`, `*.tif`, `*.tiff`, `*.wav`, `*.ogg`, `*.blend`.

### 4. ADRs fundacionales (`docs/adr/ADR-001`..`ADR-006`)
- Formato estándar (*Contexto / Decisión / Consecuencias / Criterios de Revisión*) cubriendo: `ADR-001` (100 % C# `net8.0` + `SimCore` puro), `ADR-002` (2 modos físicos Jolt+Krakensbane ↔ On-Rails + `max_linear_velocity=5000`), `ADR-003` (Leyes de Escalado 1:5 en `SimRulesConfig`), `ADR-004` (Variables Universales Stumpff + SOI Brent + RK4/RK45 async), `ADR-005` (Sin `godot_voxel`/`HeightMapShape3D`/QGIS; Pool ~300 nodos + Viewport Único Reverse-Z primero) y `ADR-006` (Persistencia JSON v1 `OrbitalState` vs `SurfaceState` + `SimCore` v1.0 sin `LunarBaseCatchUpSim`).

##### Plan de Implementación
1. Crear directorios base (`src/SimCore`, `src/SimCore.Tests`, `src/GodotGame`, `tools`, `docs/adr`) y generar `ExploradorEspacial.sln`, `SimCore.csproj` y `SimCore.Tests.csproj` en `net8.0` vía `dotnet new`.
2. Implementar `Vector3D` (`readonly struct` inmutable en `double` con operadores aritméticos, `Dot`, `Cross`, `Length`, `Normalized`), `QuaternionD` y `PhysicalConstants` (`G0 = 9.80665`, `MU_EARTH = 3.986004418e14`, `MU_MOON = 4.9048695e12`, `R_EARTH = 6_371_000.0`, `R_MOON = 1_737_400.0`) con sus tests iniciales `xUnit`.
3. Crear el proyecto `src/GodotGame/` en Godot 4.7.2 `.NET` (Forward+ Vulkan), fijar los parámetros de Jolt Physics en `project.godot`, añadir `<ProjectReference Include="..\SimCore\SimCore.csproj" />` y registrar `GodotGame.csproj` en `ExploradorEspacial.sln`.
4. Configurar `git lfs install` y crear `.gitattributes` para `.glb`, `.ktx2`, `.tif`, `.tiff`, `.wav`, `.ogg`, `.blend`.
5. Redactar `docs/adr/ADR-001-*.md` a `docs/adr/ADR-006-*.md` reflejando las decisiones congeladas del informe y verificar `dotnet build` (`0` errores, `0` warnings) + `dotnet test` (`< 1 s`).

##### Alcance
- **Qué entra (In Scope):**
  - Solución `ExploradorEspacial.sln` con `SimCore`, `SimCore.Tests` y `GodotGame` todos en `net8.0`.
  - Primitivas matemáticas base de 64 bits (`Vector3D`, `QuaternionD`, `PhysicalConstants`) sin asignaciones en heap.
  - Configuración inicial de `project.godot` (Jolt Physics, `max_linear_velocity=5000.0`, `60 Hz`).
  - Configuración Git LFS en `.gitattributes` y creación de `ADR-001`..`ADR-006`.
- **Qué queda fuera (Out of Scope):**
  - Modelos físicos específicos (`Atmosphere1976`, `RocketMassSteiner`, `UniversalKeplerPropagator`, `PersistenceService`), cubiertos en `TECH-003`..`TECH-007`.
  - Escenas jugables de vuelo o terreno esférico.
  - Configuración de `tools/.venv` Python (Fase 1B).

##### Entregables
- `ExploradorEspacial.sln`
- `src/SimCore/SimCore.csproj`, `src/SimCore/Math/Vector3D.cs`, `QuaternionD.cs`, `PhysicalConstants.cs`
- `src/SimCore.Tests/SimCore.Tests.csproj` y `MathPrimitivesTests.cs`
- `src/GodotGame/project.godot` y `src/GodotGame/GodotGame.csproj`
- `.gitattributes` y `docs/adr/ADR-001`..`ADR-006` (.md)

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Filtración accidental de referencias a `GodotSharp` dentro de `SimCore`, impidiendo pruebas headless rápidas en CLI. | Mantener `SimCore.csproj` con `<Project Sdk="Microsoft.NET.Sdk">` puro y agregar una aserción en `SimCore.Tests` que verifique por reflexión que ningún ensamblado referenciado por `SimCore` comience por `Godot`. |
| Olvidar cambiar `max_linear_velocity` en `project.godot`, dejando activo el tope por defecto de `500 m/s` de Jolt. | Fijar `physics/jolt_physics_3d/limits/max_linear_velocity=5000.0` desde el commit inicial de `project.godot` y verificarlo automáticamente en `SPIKE-001` y `QA-001`. |
| Versionar binarios pesados sin Git LFS inflando el historial Git. | Activar `git lfs install` y commitear `.gitattributes` antes de agregar cualquier asset `.glb`/`.ktx2`/`.tif`. |

##### Criterios de Aceptación
- [ ] `dotnet build ExploradorEspacial.sln` compila `SimCore`, `SimCore.Tests` y `GodotGame` en `net8.0` con exactamente `0` errores y `0` warnings.
- [ ] Inspección de `src/SimCore/SimCore.csproj` y un test de reflexión en `SimCore.Tests` confirman `0` dependencias de `GodotSharp` o SDK de Godot.
- [ ] `dotnet test ExploradorEspacial.sln` ejecuta la suite base `xUnit` al 100 % en verde con duración total `< 1,0 s` en CLI.
- [ ] `src/GodotGame/project.godot` declara `Jolt Physics`, `physics_ticks_per_second=60` y `max_linear_velocity=5000.0`.
- [ ] `.gitattributes` configura filtros Git LFS para `*.glb`, `*.ktx2`, `*.tif`, `*.tiff`, `*.wav`, `*.ogg`, `*.blend`, y existen los 6 documentos completos `docs/adr/ADR-001`..`ADR-006`.

##### Verificación QA
Comprobación automatizada en CLI (`dotnet build`, `dotnet test`, `git lfs status`) e inspección de `.csproj`, `project.godot` y `docs/adr/ADR-001..006` durante `QA-001`.

##### Referencias
- `docs/backlog/SPRINT_0_DETALLADO.md (Sección 3 y Sección 6: ADRs Fundacionales)`
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 3: Arquitectura Técnica Definitiva y Estructura del repositorio)`
- `docs/backlog/DOR_Y_DOD.md (Sección 4.1: DoD Global)`

---

<a id="tech-003"></a>
#### [TECH-003] Implementar Atmosphere1976 (7 capas NASA) con compresión vertical 1:5 y tests xUnit

| Campo | Valor |
| :--- | :--- |
| **ID** | `TECH-003` |
| **Tipo** | Technical Issue |
| **Épica** | EP-01 — Cimientos de Ingeniería, SimCore net8.0 y Calibración Física 1:5 |
| **Feature** | FEAT-02 — Motor Matemático SimCore (1:1 NASA y Leyes de Escalado 1:5) |
| **Milestone / Sprint** | `M0` / Sprint 0 |
| **Prioridad / Estado** | `P0` / `Ready` |
| **Estimación / SP** | `12 h` / `5 SP` |
| **Dependencias** | `TECH-002` |
| **Labels** | `P0-critico`, `tipo:tech-issue`, `fase-0`, `area:simcore` |

##### Contexto de Negocio y Técnico
El ascenso de un lanzador orbital depende físicamente de tres fenómenos acoplados a la densidad y presión ambiente: la variación de empuje/$I_{sp}$ en toberas de De Laval (`TECH-004`), la presión dinámica Max-Q (`TECH-010`) y el calentamiento de reentrada Sutton-Graves (`TECH-005`). Además, si se aplica una atmósfera de 85–100 km intacta sobre una Tierra a escala `1:5` ($R_T = 1.274{,}2\text{ km}$), se forma una 'atmósfera burbuja' (7,8 % del radio) que arruina el giro gravitatorio. `TECH-003` implementa en `SimCore` (`FEAT-02`) el modelo U.S. Standard Atmosphere 1976 exacto con compresión geopotencial configurable y cero asignaciones en heap.

##### Especificación Detallada
Implementar en `src/SimCore/Atmosphere/Atmosphere1976.cs` el modelo atmosférico barométrico estándar de 7 capas (0 m a 84.852 m de altitud geopotencial) con soporte nativo para el factor de compresión vertical $k_{\text{atm}}$ (`1,00×` en escala 1:1; `0,78×` por defecto en escala 1:5 → tope efectivo `~66,18 km`, rango aceptable `65–75 km`).

### 1. Constantes y tabla exacta de 7 capas (U.S. Standard Atmosphere 1976)
- Constantes SI: $R_0 = 6.356.766\text{ m}$ (radio geopotencial ref.), $g_0 = 9{,}80665\text{ m/s}^2$, $M = 0{,}0289644\text{ kg/mol}$, $R^* = 8{,}3144598\text{ J/(mol·K)}$, $\gamma = 1{,}40$, $R_{\text{air}} = 287{,}05287\text{ J/(kg·K)}$.
- Nivel del mar ($H = 0$): $P_0 = 101.325\text{ Pa}$, $T_0 = 288{,}15\text{ K}$, $\rho_0 = 1{,}2250\text{ kg/m}^3$, $c_{s0} = 340{,}294\text{ m/s}$.
- Capas base $(b, H_b\text{ [m]}, P_b\text{ [Pa]}, T_b\text{ [K]}, L_b\text{ [K/m]})$:
  - Capa 0 (Troposfera): `0`, `101325.0`, `288.15`, `-0.0065`
  - Capa 1 (Tropopausa isotérmica): `11000`, `22632.1`, `216.65`, `0.0`
  - Capa 2 (Estratosfera inf.): `20000`, `5474.89`, `216.65`, `+0.0010`
  - Capa 3 (Estratosfera sup.): `32000`, `868.019`, `228.65`, `+0.0028`
  - Capa 4 (Estratopausa isotérmica): `47000`, `110.906`, `270.65`, `0.0`
  - Capa 5 (Mesosfera inf.): `51000`, `66.9389`, `270.65`, `-0.0028`
  - Capa 6 (Mesosfera sup. hasta 84.852 m): `71000`, `3.95642`, `214.65`, `-0.0020`

### 2. Ecuaciones exactas y compresión vertical 1:5
- Altitud geopotencial escalada: dada altitud geométrica $z \ge 0$ (si $z < 0$, clampear a `0` o extrapolar capa 0 de forma segura sin `NaN`), calcular $z_{\text{eq}} = z / k_{\text{atm}}$ y $H = \frac{R_0 \cdot z_{\text{eq}}}{R_0 + z_{\text{eq}}}$.
- Temperatura: $T = T_b + L_b (H - H_b)$.
- Presión barométrica:
  - Si $L_b \ne 0$: $P = P_b \cdot \left(\frac{T_b}{T}\right)^{\frac{g_0 M}{R^* L_b}}$.
  - Si $L_b = 0$: $P = P_b \cdot \exp\left(\frac{-g_0 M (H - H_b)}{R^* T_b}\right)$.
- Densidad $\rho = \frac{P}{R_{\text{air}} T}$, velocidad del sonido $c_s = \sqrt{\gamma R_{\text{air}} T}$ y número de Mach $M = v / c_s$.
- Sobre $H = 84.852\text{ m}$ (hasta vacío total en $H_{\text{cutoff}} = 100.000\text{ m}$ equivalente): decaimiento exponencial suave $C^1$ hasta `0` para evitar saltos bruscos de arrastre o calor en reentrada.

### 3. Contratos C# sin basura GC
- `public readonly record struct AtmosphereSample(double PressurePa, double TemperatureK, double DensityKgM3, double SpeedOfSoundMs, bool IsVacuum);`
- `public sealed class Atmosphere1976 { public AtmosphereSample Evaluate(double geometricAltitudeMeters, double verticalCompressionFactor = 1.0); public double ComputeMach(double speedMs, in AtmosphereSample sample); }`
- Cero asignaciones en heap (`0 B` medidos con `GC.GetAllocatedBytesForCurrentThread()`).

##### Plan de Implementación
1. Definir la tabla inmutable `static readonly Layer[]` con las 7 capas NASA 1976 y el struct `readonly record struct AtmosphereSample` en `src/SimCore/Atmosphere/`.
2. Implementar `Atmosphere1976.Evaluate(double geometricAltitudeMeters, double verticalCompressionFactor)` cubriendo ramas isotérmicas ($L_b = 0$), gradiente lineal ($L_b \ne 0$), clamping para $z < 0$ y decaimiento suave sobre `84.852 m` hasta vacío absoluto.
3. Implementar helpers `ComputeMach(double speedMs, in AtmosphereSample sample)` y `ComputeDynamicPressure(double speedMs, in AtmosphereSample sample)` ($q = \frac{1}{2}\rho v^2$).
4. Crear `src/SimCore.Tests/Atmosphere1976Tests.cs` verificando: (a) las 8 altitudes clave NASA en `1:1` con tolerancia `< 0,1 %`, (b) continuidad $C^0$ y monotonicidad de presión/densidad cada `100 m` de `0` a `120 km`, (c) compresión `0,78×` en modo `1:5` manteniendo idénticos $P_0, \rho_0$ al nivel del mar y (d) benchmark de `0 B` asignados en `100.000` evaluaciones.

##### Alcance
- **Qué entra (In Scope):**
  - Modelo barométrico U.S. Standard Atmosphere 1976 de 7 capas en `double` (`SimCore`).
  - Compresión geopotencial configurable (`1,0×` para 1:1 y `0,78×` para 1:5).
  - Cálculo de presión, temperatura, densidad, velocidad del sonido, Mach y presión dinámica.
  - Suite completa `xUnit` con validación de precisión NASA `< 0,1 %` y `0 B` heap allocations.
- **Qué queda fuera (Out of Scope):**
  - Clima dinámico, vientos laterales o variaciones estacionales/latitudinales.
  - Shader visual de dispersión Rayleigh (cubierto en `US-002`).
  - Atmósferas de otros planetas fuera de la Tierra (la Luna opera en vacío absoluto `IsVacuum = true`).

##### Entregables
- `src/SimCore/Atmosphere/AtmosphereSample.cs`
- `src/SimCore/Atmosphere/Atmosphere1976.cs`
- `src/SimCore.Tests/Atmosphere1976Tests.cs`

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Discontinuidad en el tope de la capa 6 (`84.852 m`) que provoque picos abruptos en arrastre o flujo térmico al entrar desde el espacio. | Aplicar cola exponencial suave acoplada a la altura de escala local entre `84.852 m` y `100.000 m` equivalentes con umbral explícito de vacío (`IsVacuum = true`) verificado por test de monotonicidad. |
| Uso de altitud geométrica directa en lugar de geopotencial $H$, acumulando error > 0,5 % en mesosfera frente a tablas NASA. | Convertir siempre $z_{\text{eq}}$ a $H = R_0 z_{\text{eq}} / (R_0 + z_{\text{eq}})$ antes de indexar las capas y validar los 8 puntos NASA en `xUnit`. |

##### Criterios de Aceptación
- [ ] En modo `1:1` (`verticalCompressionFactor = 1.0`), `Atmosphere1976.Evaluate` reproduce temperatura, presión y densidad en `0`, `11.000`, `20.000`, `32.000`, `47.000`, `51.000`, `71.000` y `84.852 m` con error relativo `< 0,1 %` respecto a las tablas oficiales NASA 1976.
- [ ] En modo `1:5` (`verticalCompressionFactor = 0.78`), la presión y densidad a nivel del mar se mantienen exactas (`101.325 Pa`, `1,2250 kg/m³`) y la atmósfera comprime de forma estrictamente monótona y continua hasta vacío efectivo cerca de `66–78 km` sin valores negativos ni `NaN`.
- [ ] La consulta para altitudes negativas (`z < 0`) o extremas (`z = 500.000 m`) nunca lanza excepciones ni produce `NaN`/`Infinity`.
- [ ] Un test de asignación de memoria en `SimCore.Tests` ejecutando `100.000` llamadas consecutivas a `Evaluate` confirma `0 B` asignados en el heap gestionado.

##### Verificación QA
Ejecución de `dotnet test --filter Atmosphere1976Tests` verificando `< 0,1 %` de error NASA, continuidad 1:5 y `0 B` de asignación en heap durante `QA-001`.

##### Referencias
- `Simulador Espacial Realista en Godot.md (Sección 'Atmósfera estándar, arrastre transónico, Max-Q y estabilidad de Barrowman')`
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 2.2 #1: Atmósfera burbuja y compresión 0,75-0,80x)`
- `docs/backlog/SPRINT_0_DETALLADO.md (Sección 4: Tabla SimRulesConfig y Atmosphere1976Tests)`

---

<a id="tech-004"></a>
#### [TECH-004] Implementar RocketMassSteiner (CoM/inercia por Steiner), DeLaval/Summerfield y validación Tsiolkovski 1:1

| Campo | Valor |
| :--- | :--- |
| **ID** | `TECH-004` |
| **Tipo** | Technical Issue |
| **Épica** | EP-01 — Cimientos de Ingeniería, SimCore net8.0 y Calibración Física 1:5 |
| **Feature** | FEAT-02 — Motor Matemático SimCore (1:1 NASA y Leyes de Escalado 1:5) |
| **Milestone / Sprint** | `M0` / Sprint 0 |
| **Prioridad / Estado** | `P0` / `Ready` |
| **Estimación / SP** | `16 h` / `5 SP` |
| **Dependencias** | `TECH-003` |
| **Labels** | `P0-critico`, `tipo:tech-issue`, `fase-0`, `area:simcore` |

##### Contexto de Negocio y Técnico
Ensamblar cohetes como un único `RigidBody3D` compuesto elimina el *wobble* destructivo de cadenas de joints, pero obliga a calcular dinámicamente en `SimCore` la masa total, el Centro de Masa (CoM) y el tensor de inercia por el teorema de los ejes paralelos (Steiner) a medida que el 85–93 % de propelente se consume. En paralelo, los motores cohete deben responder a la ecuación de De Laval dependiente de la presión atmosférica de `TECH-003` con criterio de separación de flujo de Summerfield ($P_e < 0{,}35\,P_a$) y validar la aritmética multietapa de Tsiolkovski 1:1 antes de calibrar la escala 1:5 en `TECH-005`.

##### Especificación Detallada
Implementar en `src/SimCore/Propulsion/` tres módulos matemáticos puros libres de Godot y sin asignaciones en bucles calientes:

### 1. `RocketMassSteiner.cs` (Masa compuesta, CoM e Inercia por Teorema de Steiner)
- Recibe un `ReadOnlySpan<PartMassElement>` (posición local `Vector3D`, masa actual `double`, inercia local diagonal `Vector3D`, estado de combustible).
- Calcula:
  - $M_{\text{tot}} = \sum_i m_i$
  - $\mathbf{r}_{\text{CoM}} = \frac{1}{M_{\text{tot}}} \sum_i m_i \mathbf{r}_i$
  - Para cada pieza con $\mathbf{d}_i = \mathbf{r}_i - \mathbf{r}_{\text{CoM}}$: $I_{xx} = \sum_i [I_{xx,i} + m_i (d_{y,i}^2 + d_{z,i}^2)]$ (y análogos $I_{yy}, I_{zz}$), más el tensor completo $3\times 3$ simétrico listo para futura diagonalización en Cap. 2.
- **Caso benchmark obligatorio (cohete modular de 146 t):** cápsula `4 t` a `25 m`, 2.ª etapa `22 t` a `18 m`, 1.ª etapa `120 t` llena / `10 t` vacía a `6,5 m` → al vaciar etapa 1, el CoM debe subir de **`8,74 m` a `15,58 m` (`+6,84 m`)** y la inercia de cabeceo caer **~70,0 %** (`5,55M` → `1,67M kg·m²`).

### 2. `DeLavalSummerfield.cs` (Empuje dependiente de presión y separación de flujo)
- Ecuación general de empuje: $F(P_a) = \dot{m} v_e + (P_e - P_a) A_e = F_{\text{vac}} - P_a A_e$, con $I_{sp}(P_a) = \frac{F(P_a)}{\dot{m} g_0}$ ($g_0 = 9{,}80665\text{ m/s}^2$).
- Criterio empírico de Summerfield: si $P_a > 0$ y $P_e < 0{,}35\,P_a$ (umbral configurable `[0.35, 0.40]`), marcar `FlowSeparationState = OverexpandedSeparated`, calcular severidad $s = 1 - \frac{P_e}{0{,}35\,P_a}$, aplicar pérdida de eficiencia en empuje y emitir vector de carga lateral estocástica determinista (semilla fija para tests) capaz de fracturar la campana si persiste.

### 3. `TsiolkovskiCalc.cs` (Ecuación ideal y escalonamiento multietapa)
- Calcula $\Delta v = I_{sp} g_0 \ln(m_0 / m_f)$, relación de masas $MR = e^{\Delta v / (I_{sp} g_0)}$, techo físico $MR_{\max} = 1/\varepsilon$ y fracción de carga útil $\lambda$ para $N$ etapas.
- **Benchmarks 1:1 obligatorios** ($I_{sp} = 320\text{ s}$, $\varepsilon = 0{,}08$, $\Delta v = 9.400\text{ m/s}$): 1 etapa $MR = 19{,}99 > 12{,}50$ (SSTO imposible); 2 etapas `2,44 %`; 3 etapas `3,08 %`; 4 etapas `3,33 %`; ida lunar `15.300 m/s` ≈ `0,60 %` (`~167 t/t`).

##### Plan de Implementación
1. Crear `PartMassElement` (`readonly record struct`), `MassPropertiesResult` (`readonly record struct`) y `RocketMassSteiner.Compute(ReadOnlySpan<PartMassElement>)` en `src/SimCore/Propulsion/`.
2. Implementar `EngineSpec` y `DeLavalSummerfield.Evaluate(in EngineSpec spec, double throttle, double ambientPressurePa)` devolviendo `EngineEvaluationResult` (empuje N, flujo másico kg/s, $I_{sp}$ efectivo s, bandera Summerfield y magnitud de carga lateral N).
3. Implementar `TsiolkovskiCalc` con cálculo analítico por etapa y evaluación de factibilidad de misión dado $(\Delta v, I_{sp}, \varepsilon, N)$.
4. Escribir `src/SimCore.Tests/RocketMassSteinerTests.cs` verificando el caso de `146 t`, las 5 cifras exactas de Tsiolkovski 1:1, la curva de empuje De Laval `101.325 Pa → 0 Pa`, el disparo de Summerfield para un motor de vacío a nivel del mar y `0 B` asignados en `Compute`.

##### Alcance
- **Qué entra (In Scope):**
  - Cálculo de masa total, CoM y momentos de inercia principales (y tensor 3×3) mediante Steiner.
  - Ecuación general de empuje de De Laval y criterio de separación de flujo Summerfield ($P_e < 0{,}35\,P_a$).
  - Calculadora analítica multietapa de Tsiolkovski y sus benchmarks NASA 1:1.
  - Pruebas unitarias `xUnit` completas y benchmark cero-asignación.
- **Qué queda fuera (Out of Scope):**
  - Integración directa con `RigidBody3D` / Jolt Physics (cubierto en `SPIKE-001` y `US-001`).
  - Calibración de leyes de escalado 1:5 y Sutton-Graves (cubiertos en `TECH-005`).
  - Diagonalización de autovectores para estaciones asimétricas (Capítulo 2 `EPIC-001`).

##### Entregables
- `src/SimCore/Propulsion/RocketMassSteiner.cs`
- `src/SimCore/Propulsion/DeLavalSummerfield.cs`
- `src/SimCore/Propulsion/TsiolkovskiCalc.cs`
- `src/SimCore.Tests/RocketMassSteinerTests.cs`

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Calcular la inercia respecto al origen local del cohete en lugar de respecto al nuevo CoM, generando momentos de inercia erróneos al vaciarse los tanques. | Restar siempre $\mathbf{d}_i = \mathbf{r}_i - \mathbf{r}_{\text{CoM}}$ en dos pasadas sobre el `ReadOnlySpan` y validar exactamente `5,55M → 1,67M kg·m²` en el test de `146 t`. |
| Empuje negativo espurio cuando $P_a A_e > F_{\text{vac}}$ en motores de vacío extremos a nivel del mar. | Clampear empuje neto mínimo a `>= 0 N` mientras se activa la penalización/daño por separación de flujo Summerfield. |

##### Criterios de Aceptación
- [ ] El test de referencia de `146 t` reproduce desplazamiento de CoM de `8,74 m ± 0,02 m` (lleno) a `15,58 m ± 0,02 m` (vacío, `+6,84 m`) y reducción de inercia de cabeceo de `~70,0 %` (`±1,0 %`).
- [ ] Tsiolkovski `1:1` ($I_{sp}=320\text{ s}, \varepsilon=0{,}08, \Delta v=9.400\text{ m/s}$) reproduce `MR = 19,99 > 12,50` (SSTO imposible), 2 etapas `2,44 % ± 0,03 %`, 3 etapas `3,08 % ± 0,03 %`, 4 etapas `3,33 % ± 0,03 %` e ida lunar `15.300 m/s` ≈ `0,60 % ± 0,05 %`.
- [ ] Para un motor de vacío ($P_e = 18.000\text{ Pa}$), `DeLavalSummerfield.Evaluate` a nivel del mar (`101.325 Pa`) activa `OverexpandedSeparated` ($18.000 < 0{,}35 \times 101.325 = 35.463,75\text{ Pa}$), penaliza empuje y reporta carga lateral; a `0 Pa` entrega exactamente `ThrustVacNewtons` e `IspVacSec` sin alerta.
- [ ] `RocketMassSteiner.Compute` y `DeLavalSummerfield.Evaluate` ejecutan con `0 B` asignados en heap en bucle de `50.000` iteraciones.

##### Verificación QA
Ejecución de `dotnet test --filter RocketMassSteinerTests` verificando exactitud contra benchmarks 1:1 y cero asignaciones en heap durante `QA-001`.

##### Referencias
- `Simulador Espacial Realista en Godot.md (Secciones 'Ensamblaje modular', 'Empuje, impulso específico y separación de flujo' y 'Ecuación de Tsiolkovski')`
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 2.1: Base aeroespacial verificada)`
- `docs/backlog/SPRINT_0_DETALLADO.md (Sección 4: RocketMassSteinerTests)`

---

<a id="tech-005"></a>
#### [TECH-005] Implementar SimRulesConfig (Leyes de Escalado 1:5), SuttonGravesScaled (S^1.5) y suite xUnit de balance

| Campo | Valor |
| :--- | :--- |
| **ID** | `TECH-005` |
| **Tipo** | Technical Issue |
| **Épica** | EP-01 — Cimientos de Ingeniería, SimCore net8.0 y Calibración Física 1:5 |
| **Feature** | FEAT-02 — Motor Matemático SimCore (1:1 NASA y Leyes de Escalado 1:5) |
| **Milestone / Sprint** | `M0` / Sprint 0 |
| **Prioridad / Estado** | `P0` / `Ready` |
| **Estimación / SP** | `16 h` / `5 SP` |
| **Dependencias** | `TECH-004` |
| **Labels** | `P0-critico`, `tipo:tech-issue`, `fase-0`, `area:simcore`, `area:materiales` |

##### Contexto de Negocio y Técnico
La auditoría independiente de Gemini 4 Carbon (High) detectó la grieta más grave del diseño original: escalar la Tierra y la Luna a `1:5` ($R_T = 1.274{,}2\text{ km}, v_{\text{LEO}} \approx 3.406\text{ m/s}$) sin leyes de escalado físico colapsa toda la ingeniería del juego. Un cohete de 1 sola etapa de acero 301 ($\varepsilon=0{,}12$) alcanza LEO trivialmente ($MR = 4{,}77 < 8{,}33$) y Sutton-Graves cae a $5^{-1{,}5} = 8{,}94\%$ (`16,6 W/cm²`), volviendo inútiles el Al-Li 2195, el Hydrolox y los escudos Avcoat/PICA-X. `TECH-005` codifica `SimRulesConfig` y `SuttonGravesScaled` en `SimCore` (`FEAT-02`) con una suite de regresión `xUnit` que blinda el balance del juego.

##### Especificación Detallada
Implementar el sistema de presets físicos (`scale_1to5_calibrated` por defecto y `scale_1to1_realistic`) y el modelo aerotermodinámico de Sutton-Graves escalado por $S^{1{,}5}$ en `src/SimCore/Config/` y `src/SimCore/Thermal/`.

### 1. Contrato `SimRulesConfig` (`src/SimCore/Config/SimRulesConfig.cs`)
- Carga determinista desde `src/GodotGame/Data/rules_1to5.json` y `rules_1to1.json` (más factory methods en C# para tests):
  - `ScaleFactorS`: `5.0` (1:5) vs `1.0` (1:1). Radios $R/S$ (`1.274,2 km` Tierra, `347,5 km` Luna), $\mu / S^2$, $g_0$ superficial intacta (`9,81` / `1,625 m/s²`), velocidades orbitales $v / \sqrt{S}$.
  - `AtmosphereCompressionFactor`: `0.78` (1:5, tope `~66–75 km`) vs `1.00` (1:1).
  - `StructuralEpsilonMultiplier`: valor calibrado y congelado dentro de **`[2.20, 2.50]`** (y opcionalmente `IspMultiplier` fijo en `1.00` para máxima claridad pedagógica en $I_{sp}$, o par único congelado y documentado en `ADR-003`).
  - `SuttonGravesHeatMultiplier`: $S^{1{,}5} = 5^{1{,}5} = \mathbf{11{,}1803398875}$ en 1:5 vs `1.0` en 1:1 (matemáticamente equivalente a evaluar $\dot{q}$ con $v_{\text{eq}} = v\sqrt{S}$).

### 2. Modelo `SuttonGravesScaled` (`src/SimCore/Thermal/SuttonGravesScaled.cs`)
- Ecuación SI en punto de estancamiento: $\dot{q}_{\text{conv}} = k_{\text{SG}} \cdot S^{1{,}5} \cdot \sqrt{\frac{\rho}{R_n}} \cdot v^3$ en **W/m²**, con $k_{\text{SG,Tierra}} = 1{,}7415 \times 10^{-4}\text{ W/(m}^2 \cdot (\text{kg/m}^3)^{1/2} \cdot \text{m}^{-1/2} \cdot (\text{m/s})^3)$ (dividir entre `10.000` para **W/cm²**).
- Componente radiativo simplificado para retorno lunar (calibrado para que Apollo $10{,}5\text{ km/s}$ totalice `~350 W/cm²` desde `161,2 W/cm²` convectivos).
- Evaluación de envolvente térmica contra materiales TPS core: `LI-900` (límite `1.590 K` múltiple / `1.760 K` único, apto LEO), `Avcoat` (`~350 W/cm²`, `2.500–3.000 °C` ablativo) y `PICA-X` (`> 1.000 W/cm²`, ablativo ultraligero).

### 3. Suite de regresión de balance 1:5 (`ScalingLaws1To5Tests.cs` y `SuttonGravesTests.cs`)
- **Test anti-SSTO:** 1 etapa con Acero 301 ($\varepsilon_{\text{base}} = 0{,}12 \times k_\varepsilon$) + Kerolox (`Isp=300–320 s`) **NO** alcanza $\Delta v_{\text{LEO,1:5}} \approx 4.600\text{ m/s}$.
- **Test LEO 2 etapas:** 2 etapas con Kerolox + Al 2219 alcanzan LEO 1:5 con margen positivo (`2–6 %` fracción útil).
- **Test Ascenso Directo Lunar:** misión ida y vuelta Tierra–Luna–Tierra en 1:5 (`~8.500–9.200 m/s` prácticos escalados) resulta inviable en 2 etapas de acero y exige 3–4 etapas con `Al-Li 2195` + `Hydrolox`.
- **Test Sutton-Graves 1:1 y 1:5:** `13,64 W/cm² ± 0,05` (NASA), `161,2 W/cm² ± 0,5` (Apollo 1:1), y en retorno lunar 1:5 (`× 11,1803`) `LI-900` falla garantizado mientras `Avcoat` y `PICA-X` sobreviven.

##### Plan de Implementación
1. Crear `SimRulesConfig.cs` y los presets JSON `src/GodotGame/Data/rules_1to5.json` y `rules_1to1.json` con validación de invariantes (ningún multiplicador `<= 0`).
2. Implementar `SuttonGravesScaled.cs` y `TpsThermalEnvelope.cs` con cálculo exacto en SI (W/m² y W/cm²), temperatura de equilibrio radiativo $T_{\text{eq}} = (\dot{q}/(\epsilon\sigma))^{1/4}$ y evaluación de fallo para `LI-900`, `Avcoat` y `PICA-X`.
3. Calibrar numéricamente el valor exacto de `StructuralEpsilonMultiplier` en `[2.20, 2.50]` corriendo escenarios de 1, 2, 3 y 4 etapas sobre `TsiolkovskiCalc`, y congelar el resultado en `ADR-003`.
4. Escribir `SuttonGravesTests.cs` y `ScalingLaws1To5Tests.cs` en `src/SimCore.Tests/` asegurando que cualquier cambio futuro que rompa la imposibilidad de SSTO o la necesidad de TPS lunar haga fallar inmediatamente `dotnet test`.

##### Alcance
- **Qué entra (In Scope):**
  - Clase `SimRulesConfig` y presets `rules_1to5.json` / `rules_1to1.json`.
  - Ecuación de Sutton-Graves en SI con factor $S^{1{,}5}$ y modelo de evaluación TPS (`LI-900`, `Avcoat`, `PICA-X`).
  - Tests unitarios `xUnit` NASA 1:1 y regresión de balance 1:5.
- **Qué queda fuera (Out of Scope):**
  - Oclusión aerodinámica por cofias y cono de choque 3D (cubierto en `US-003`).
  - Shader visual de plasma de reentrada (cubierto en `US-018`).
  - Economía y límite de masa en plataforma (cubiertos en `US-017`).

##### Entregables
- `src/SimCore/Config/SimRulesConfig.cs`
- `src/SimCore/Thermal/SuttonGravesScaled.cs` y `TpsThermalEnvelope.cs`
- `src/GodotGame/Data/rules_1to5.json` y `src/GodotGame/Data/rules_1to1.json`
- `src/SimCore.Tests/SuttonGravesTests.cs` y `src/SimCore.Tests/ScalingLaws1To5Tests.cs`

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Confusión de unidades en Sutton-Graves (mezclar W/m² con W/cm² por factor 10.000), produciendo flujos térmicos absurdos. | Nombrar explícitamente propiedades con unidades (`HeatFluxWPerM2`, `HeatFluxWPerCm2`) y fijar tests contra los dos benchmarks verificados (`13,64 W/cm²` NASA y `161,2 W/cm²` Apollo). |
| Sobre-penalizar $\varepsilon$ volviendo imposible el Ascenso Directo Lunar incluso con Al-Li 2195 + Hydrolox en 4 etapas. | Incluir en `ScalingLaws1To5Tests` tanto cota inferior (SSTO imposible) como cota superior (Ascenso Directo 4 etapas Al-Li 2195 + Hydrolox viable con margen positivo `> 5 %`). |

##### Criterios de Aceptación
- [ ] Sutton-Graves en modo `1:1` reproduce `13,64 W/cm² ± 0,05` para el caso NASA ($\rho=3{,}1459\times 10^{-4}\text{ kg/m}^3, R_n=1{,}0\text{ m}, v=3.535\text{ m/s}$) y `161,2 W/cm² ± 0,5` convectivos para Apollo ($\rho=3\times 10^{-4}, R_n=4{,}69\text{ m}, v=10.500\text{ m/s}$).
- [ ] En modo `1:5` calibrado (`× 11,1803`), el retorno lunar ($v_{1:5} = 10.500 / \sqrt{5} \approx 4.695{,}7\text{ m/s}$) reproduce exactamente el flujo equivalente `161,2 W/cm²`, provocando fallo de `LI-900` (`> 1.760 K`) y supervivencia de `Avcoat` y `PICA-X`.
- [ ] `ScalingLaws1To5Tests` demuestra de forma automatizada: (a) 1 etapa Acero 301 + Kerolox falla en alcanzar LEO `1:5`; (b) 2 etapas Al 2219 + Kerolox alcanzan LEO `1:5`; (c) Ascenso Directo Tierra–Luna–Tierra exige 3–4 etapas con `Al-Li 2195` + `Hydrolox` cerrando con margen positivo.
- [ ] Los presets `rules_1to5.json` y `rules_1to1.json` deserializan sin errores y la decisión numérica queda congelada en `docs/adr/ADR-003`.

##### Verificación QA
Ejecución de `dotnet test --filter "ScalingLaws1To5Tests|SuttonGravesTests"` y revisión de `rules_1to5.json` contra las cotas de Carbon-High durante `QA-001`.

##### Referencias
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 2.2 #1: LA GRIETA MAYOR — Escala 1:5 sin Leyes de Escalado)`
- `Simulador Espacial Realista en Godot.md (Secciones 'Control de actitud y calentamiento de reentrada' y 'Sistemas de Protección Térmica')`
- `docs/backlog/SPRINT_0_DETALLADO.md (Sección 4: Tabla SimRulesConfig, ScalingLaws1To5Tests y SuttonGravesTests)`

---

<a id="tech-006"></a>
#### [TECH-006] Implementar UniversalKeplerPropagator (Stumpff) y detector numérico de cruce SOI con Brent

| Campo | Valor |
| :--- | :--- |
| **ID** | `TECH-006` |
| **Tipo** | Technical Issue |
| **Épica** | EP-01 — Cimientos de Ingeniería, SimCore net8.0 y Calibración Física 1:5 |
| **Feature** | FEAT-02 — Motor Matemático SimCore (1:1 NASA y Leyes de Escalado 1:5) |
| **Milestone / Sprint** | `M0` / Sprint 0 |
| **Prioridad / Estado** | `P0` / `Ready` |
| **Estimación / SP** | `20 h` / `8 SP` |
| **Dependencias** | `TECH-002` |
| **Labels** | `P0-critico`, `tipo:tech-issue`, `fase-0`, `area:simcore`, `area:orbital` |

##### Contexto de Negocio y Técnico
Un tránsito Tierra–Luna real dura 3–5 días y exige aceleración temporal de hasta `100.000×` en modo `On-Rails`. La ecuación kepleriana elíptica clásica $M = E - e\sin E$ explota con `NaN` al cruzar a una trayectoria hiperbólica ($e > 1$, obligatoria en toda llegada a la SOI lunar) o cerca de $e \approx 1$. Asimismo, un paso de tiempo ingenuo a `100.000×` atraviesa la SOI móvil de la Luna (`66.194 km` en 1:1 / `13.238,8 km` en 1:5) sin detectarla (*tunneling*). `TECH-006` entrega el núcleo orbital analítico libre de singularidades en `SimCore` (`FEAT-02`).

##### Especificación Detallada
Implementar en `src/SimCore/Orbital/` el propagador analítico de 2 cuerpos en 64 bits mediante **Variables Universales (funciones de Stumpff $C(z)$ y $S(z)$)** y el detector numérico adaptativo de cruce de SOI con **método de Brent**.

### 1. `StumpffFunctions.cs` y `UniversalKeplerPropagator.cs`
- Funciones de Stumpff exactas con ramas analíticas para $z > 10^{-6}$ (trigonométricas), $z < -10^{-6}$ (hiperbólicas) y serie de Taylor de orden 6 para $|z| \le 10^{-6}$ eliminando cancelación catastrófica en $e \to 1$.
- Dada $(\mathbf{r}_0, \mathbf{v}_0, \mu, \Delta t)$ en `Vector3D` (`double`):
  - Calcular $\alpha = \frac{2}{r_0} - \frac{v_0^2}{\mu}$ (inversa del semieje mayor: $>0$ elipse, $=0$ parábola, $<0$ hipérbola).
  - Resolver la ecuación universal de Kepler $\sqrt{\mu}\Delta t = \frac{\mathbf{r}_0\cdot\mathbf{v}_0}{\sqrt{\mu}} \chi^2 C(\alpha\chi^2) + (1 - \alpha r_0)\chi^3 S(\alpha\chi^2) + r_0\chi$ mediante **Laguerre-Conway** (o Newton-Raphson acotado con respaldo de bisección, tolerancia $|\Delta\chi| < 10^{-12}$, máx. 50 iteraciones).
  - Reconstruir estado $(\mathbf{r}, \mathbf{v})$ vía coeficientes de Lagrange $f, g, \dot{f}, \dot{g}$ verificando identidad $f\dot{g} - \dot{f}g = 1$.
- Utilidades orbitales: cálculo de elementos keplerianos clásicos $(a, e, i, \Omega, \omega, \nu)$, periapsis/apoapsis, periodo orbital, velocidad *vis-viva* y radio de Laplace $R_{\text{SOI}} = a_{\text{body}} (\mu_{\text{body}} / \mu_{\text{parent}})^{2/5}$.

### 2. `SoiDetectorBrent.cs` (Cero *tunneling* a `100.000×`)
- Función distancia con signo a la frontera SOI móvil de un cuerpo hijo $B$ respecto al padre $P$: $d(t) = \|\mathbf{r}_{\text{vessel}}(t) - \mathbf{r}_B(t)\| - R_{\text{SOI},B}$.
- Búsqueda en dos fases sobre ventana $[t_0, t_0 + \Delta t_{\text{warp}}]$:
  1. **Subdivisión adaptativa:** muestrear la ventana con paso acotado por $\min(\Delta t_{\text{max}}, R_{\text{SOI}} / (4 \cdot v_{\text{rel,max}}))$ o detección de mínimo local de $d(t)$ para garantizar que ni siquiera un rasante rápido a `100.000×` salte la esfera lunar.
  2. **Refinamiento Brent (`BrentRootFinder`):** sobre cualquier subintervalo con cambio de signo $d(t_a)\cdot d(t_b) \le 0$ (o mínimo con $d < 0$), aislar el instante exacto de cruce $t_{\text{cross}}$ con error `< 0,01 s` (margen 10× mejor que el requisito `< 0,1 s`).
- Parcheo atómico de coordenadas y velocidades al cruzar la SOI: $\mathbf{r}_{\text{rel}} = \mathbf{r} - \mathbf{r}_B(t_{\text{cross}})$, $\mathbf{v}_{\text{rel}} = \mathbf{v} - \mathbf{v}_B(t_{\text{cross}})$.

##### Plan de Implementación
1. Implementar `StumpffFunctions.cs` ($C(z), S(z)$ con ramas trigonométrica, hiperbólica y Taylor $|z| \le 10^{-6}$) y verificar precisión en tests unitarios.
2. Implementar `UniversalKeplerPropagator.cs` (`Propagate(Vector3D r0, Vector3D v0, double mu, double dt)` → `OrbitalStateVector`, más `OrbitalElements` y `ComputeLaplaceSoiRadius`).
3. Implementar `CelestialEphemeris.cs` (órbita analítica Tierra–Luna configurable 1:1 y 1:5) y `SoiDetectorBrent.cs` con subdivisión adaptativa + búsqueda de mínimo/raíz por algoritmo de Brent.
4. Escribir `src/SimCore.Tests/UniversalKeplerAndSoiTests.cs` cubriendo: (a) 100 órbitas en $e=0, 0.7, 0.9999, 1.0, 1.4$ con conservación de energía específica $\epsilon$ y momento angular $\mathbf{h}$ a `< 10^{-10}`, (b) benchmarks Tierra–Luna 1:1 exactos, y (c) 10 trayectorias TLI a paso `100.000×` detectando la SOI lunar móvil con error `< 0,1 s` y `0` tunneling.

##### Alcance
- **Qué entra (In Scope):**
  - Propagador por Variables Universales (Stumpff) en 64 bits sin singularidad en $e=1$ ni $e>1$.
  - Conversión estado cartesiano ↔ elementos keplerianos y cálculo de SOI de Laplace.
  - Detector de cruce de SOI móvil con subdivisión adaptativa + refinamiento Brent.
  - Suite `xUnit` completa con benchmarks Tierra–Luna 1:1 y estrés a `100.000×`.
- **Qué queda fuera (Out of Scope):**
  - Integración numérica propulsada/atmosférica `RK4` y solver predictivo `RK45` (cubiertos en `TECH-012` y `TECH-013`).
  - Simulación N-cuerpos o integrador Yoshida-4 (descartados en `ADR-004` para Cap. 1).
  - Interfaz visual `MapView` y nodos de maniobra (cubiertos en `US-008`).

##### Entregables
- `src/SimCore/Orbital/StumpffFunctions.cs`
- `src/SimCore/Orbital/UniversalKeplerPropagator.cs`
- `src/SimCore/Orbital/CelestialEphemeris.cs`
- `src/SimCore/Orbital/SoiDetectorBrent.cs`
- `src/SimCore.Tests/UniversalKeplerAndSoiTests.cs`

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Divergencia de Newton-Raphson para la variable universal $\chi$ en órbitas hiperbólicas muy rápidas o cerca de $e=0,9999$. | Usar método de Laguerre-Conway (convergencia cúbica globalmente robusta) con salvaguarda de acotamiento por bisección si un paso sale del intervalo válido. |
| Paso grueso de *Time Warp* (`100.000×` → `~1.667 s/frame` a 60 Hz) que atraviese la SOI lunar en un solo tick cuando la nave entra y sale antes del final del paso. | Subdividir dinámicamente la ventana de búsqueda según el radio SOI y la velocidad relativa máxima, detectando mínimos locales de $d(t)$ además de cambios de signo. |

##### Criterios de Aceptación
- [ ] Propagar 100 órbitas completas (o arcos equivalentes) para $e = 0$, $e = 0{,}7$, $e = 0{,}9999$, $e = 1{,}0$ y $e = 1{,}4$ produce `0` `NaN`/`Infinity` y conserva energía específica y momento angular con error relativo `< 10^{-10}`.
- [ ] En preset `1:1`, las funciones orbitales reproducen con precisión `< 0,1 %`: SOI lunar `66.194 km`, LEO (200 km) `7.788,5 m/s`, TLI ideal `3.133,1 m/s`, $v_\infty \approx 831{,}6\text{ m/s}$, LLO (100 km) `1.633,8 m/s` y captura LOI `821,9 m/s`.
- [ ] En pruebas de estrés simulando *Time Warp* `100.000×` (`dt = 1.666,67 s` por tick) sobre trayectorias TLI directas y rasantes, `SoiDetectorBrent` detecta el 100 % de los cruces de la SOI lunar móvil con error temporal `< 0,1 s` frente a referencia tick-a-tick y `0` casos de *tunneling*.
- [ ] La propagación y detección de SOI ejecutan sin asignaciones de heap por evaluación en el camino caliente.

##### Verificación QA
Ejecución de `dotnet test --filter UniversalKeplerAndSoiTests` validando singularidades, referencias Apollo/NASA 1:1 y estrés SOI `100.000×` durante `QA-001`.

##### Referencias
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 2.1 y Sección 2.2 #3: Singularidad kepleriana y tunneling de SOI)`
- `Simulador Espacial Realista en Godot.md (Sección 'Cónicas parcheadas, Esfera de Influencia y presupuesto Tierra-Luna')`
- `docs/backlog/SPRINT_0_DETALLADO.md (Sección 4: UniversalKeplerAndSoiTests y ADR-004)`

---

<a id="tech-007"></a>
#### [TECH-007] Diseñar e implementar PersistenceService JSON v1 (OrbitalState vs SurfaceState) y esquema de naves JSON

| Campo | Valor |
| :--- | :--- |
| **ID** | `TECH-007` |
| **Tipo** | Technical Issue |
| **Épica** | EP-01 — Cimientos de Ingeniería, SimCore net8.0 y Calibración Física 1:5 |
| **Feature** | FEAT-03 — Persistencia JSON v1, Vertical Slice Jolt/Krakensbane y Go/No-Go #1 |
| **Milestone / Sprint** | `M0` / Sprint 0 |
| **Prioridad / Estado** | `P0` / `Ready` |
| **Estimación / SP** | `10 h` / `3 SP` |
| **Dependencias** | `TECH-002` |
| **Labels** | `P0-critico`, `tipo:tech-issue`, `fase-0`, `area:simcore`, `area:persistencia` |

##### Contexto de Negocio y Técnico
Un error fatal en simuladores planetarios es guardar naves posadas sobre un planeta o luna rotante como vectores orbitales inerciales `(r, v)`: al recargar o cambiar el LOD del terreno, el redondeo rotacional entierra la nave o la catapulta al espacio vía Jolt. Al mismo tiempo, las Fases 0 y 1A vuelan sin VAB gráfico usando definiciones declarativas de naves en JSON que luego producirá directamente `VabPartGraph` en Fase 2 (`TECH-017`). `TECH-007` congela el contrato JSON v1 en `SimCore` (`FEAT-03`) evitando reescrituras costosas.

##### Especificación Detallada
Diseñar e implementar en `src/SimCore/Persistence/` la capa de persistencia `PersistenceService` con `System.Text.Json` (cultura invariante, precisión completa `double` de 15–17 dígitos significativos) y los esquemas versionados **JSON v1** de partidas (`SaveGameV1`) y planos de naves (`CraftDefinitionV1`).

### 1. Contrato discriminado `SaveGameV1` (`OrbitalState` vs `SurfaceState`)
- Campos raíz: `schemaVersion` (`1`), `savedAtUtc`, `rulesPreset` (`"scale_1to5_calibrated"` | `"scale_1to1_realistic"`), `simTimeSeconds` (`double`), `vessels` (`List<VesselSaveRecord>`).
- Cada `VesselSaveRecord` incluye `vesselId`, `name`, `craftBlueprintRef`, `physicsMode` (`"OnRails"` | `"JoltLocal"`), `stageIndex`, `resources` (`Dictionary<string, double>`) y un objeto polimórfico `state` discriminado por `"kind"`:
  - **`OrbitalState`:** `bodyId`, `epochSeconds`, `positionMeters64` (`double[3]`), `velocityMetersPerSec64` (`double[3]`), `attitudeQuat` (`double[4]`), `angularVelocityRadSec` (`double[3]`).
  - **`SurfaceState`:** `bodyId`, `latitudeDeg`, `longitudeDeg`, `altAboveTerrainMeters`, `localRotationQuat` (`double[4]`), `clamped` (`bool`).
- Regla de invariante: al rotar un astro un ángulo arbitrario $\theta(t)$, una nave en `SurfaceState` reconstruye su posición mundial desde `(lat, lon, altAboveTerrain)` sobre la grilla/altura actual del cuerpo, garantizando **0 m de deriva**.

### 2. Contrato `CraftDefinitionV1` (reutilizable por VAB en Fase 2)
- Campos: `schemaVersion` (`1`), `craftId`, `displayName`, `rootPartId`, `parts` (lista de `PartNodeV1`: `partId`, `partType`, `parentPartId`, `attachNode`, `localPositionMeters`, `dryMassKg`, `materialId`, `tpsId`, `propellantId`, `propellantMassKg`, `thrustVacNewtons`, `ispSeaLevelSec`, `ispVacSec`, `nozzleExitAreaM2`, `exitPressurePa`, `gimbalMaxDeg`, `ejectionImpulseNs`, `stageIndex`).
- Proveer el archivo real `src/GodotGame/Data/rocket_box_2stage.json` (cohete de 2 etapas Kerolox con cápsula Avcoat, desacoplador `1.500 N·s`, etapa 1 Acero 301 FH + motor SL `1.100 kN`, etapa 2 Al 2219 + motor Vac `180 kN`) listo para `SPIKE-001` y `US-001`.

### 3. Validación y manejo seguro de corrupción
- `PersistenceService.SaveToJson` / `LoadFromJson` devuelven un tipo `PersistenceResult<T>` explícito (sin lanzar excepciones no controladas al UI) validando `schemaVersion`, ausencia de `NaN`/`Infinity`, IDs únicos y árbol de piezas conexo sin ciclos.

##### Plan de Implementación
1. Definir los DTOs inmutables `SaveGameV1`, `VesselSaveRecord`, `VesselStateBase` (`[JsonPolymorphic(TypeDiscriminatorPropertyName = "kind")]` con `OrbitalState` y `SurfaceState`) y `CraftDefinitionV1` en `src/SimCore/Persistence/`.
2. Implementar `PersistenceService.cs` con `JsonSerializerOptions` (`WriteIndented = true`, `NumberHandling = JsonNumberHandling.Strict` rechazando `NaN`/`Infinity`, validadores de esquema/conectividad de grafo y escritura atómica a disco vía archivo temporal + `File.Move(..., overwrite: true)`).
3. Crear `src/GodotGame/Data/rocket_box_2stage.json` siguiendo fielmente la especificación de `SPRINT_0_DETALLADO.md` Sección 5.2.
4. Implementar `src/SimCore.Tests/PersistenceV1Tests.cs` verificando round-trip exacto `double` (15–17 dígitos), invariancia de `SurfaceState` bajo rotación planetaria de `180°`, carga válida de `rocket_box_2stage.json` y rechazo controlado de JSON truncado, `schemaVersion` desconocida o ciclos en `parentPartId`.

##### Alcance
- **Qué entra (In Scope):**
  - Esquemas JSON v1 (`SaveGameV1` con `OrbitalState`/`SurfaceState` y `CraftDefinitionV1`).
  - `PersistenceService` en `SimCore` con validación estructural y escritura atómica.
  - Archivo `src/GodotGame/Data/rocket_box_2stage.json`.
  - Suite `xUnit` de round-trip, rotación superficial y corrupción controlada.
- **Qué queda fuera (Out of Scope):**
  - Integración de hotkeys `F5`/`F9` y menú de guardado en Godot (cubierto en `US-006`).
  - Migraciones a esquema v2 de Base Lunar (Capítulo 2 `EPIC-006`).
  - Editor gráfico VAB (Fase 2 `TECH-017` y `US-012`).

##### Entregables
- `src/SimCore/Persistence/SaveGameV1.cs` (incluyendo `OrbitalState` y `SurfaceState`)
- `src/SimCore/Persistence/CraftDefinitionV1.cs`
- `src/SimCore/Persistence/PersistenceService.cs`
- `src/GodotGame/Data/rocket_box_2stage.json`
- `src/SimCore.Tests/PersistenceV1Tests.cs`

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Pérdida de precisión en `double` al serializar con configuraciones regionales (comas decimales) o redondeo `float32`. | Usar `System.Text.Json` estrictamente sobre `double` (siempre cultura invariante RFC 8259) y validar round-trip exacto bit-a-bit (`BitConverter.DoubleToInt64Bits` o tolerancia `<= 1e-15`) en `PersistenceV1Tests`. |
| Corrupción de partida si el juego se cierra durante el guardado en disco. | Escribir siempre en `<save>.tmp`, hacer `Flush(flushToDisk: true)` y reemplazar el destino de forma atómica. |

##### Criterios de Aceptación
- [ ] Round-trip JSON de `SaveGameV1` en `PersistenceV1Tests` preserva los 15–17 dígitos significativos de `positionMeters64`, `velocityMetersPerSec64` y `simTimeSeconds` con error `<= 1e-15`.
- [ ] Un test verifica que una nave en `SurfaceState` (`lat = -89.68`, `lon = 129.4`, `altAboveTerrain = 0.02`) sobre un astro que rota `180°` conserva exactamente sus coordenadas geodésicas y altura local con `0,0 m` de deriva.
- [ ] `src/GodotGame/Data/rocket_box_2stage.json` pasa la validación de esquema y conectividad de `PersistenceService` con 6 piezas válidas y TWR inicial en plataforma `> 1,3`.
- [ ] Archivos JSON truncados, con `schemaVersion = 99`, con `NaN` o con ciclos en `parentPartId` devuelven `PersistenceResult.Failure` con código de error descriptivo y cero excepciones no controladas.

##### Verificación QA
Ejecución de `dotnet test --filter PersistenceV1Tests` y revisión de `rocket_box_2stage.json` durante `QA-001`.

##### Referencias
- `docs/backlog/SPRINT_0_DETALLADO.md (Sección 5: Esquemas JSON v1 y ADR-006)`
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 2.2 #8: Persistencia separada OrbitalState vs SurfaceState)`

---

<a id="spike-001"></a>
#### [SPIKE-001] Spike Jolt Physics: pivote center_of_mass, compensación dV, max_linear_velocity=5000 y PID TVC

| Campo | Valor |
| :--- | :--- |
| **ID** | `SPIKE-001` |
| **Tipo** | Spike |
| **Épica** | EP-01 — Cimientos de Ingeniería, SimCore net8.0 y Calibración Física 1:5 |
| **Feature** | FEAT-03 — Persistencia JSON v1, Vertical Slice Jolt/Krakensbane y Go/No-Go #1 |
| **Milestone / Sprint** | `M0` / Sprint 0 |
| **Prioridad / Estado** | `P0` / `Ready` |
| **Estimación / SP** | `14 h` / `5 SP` |
| **Dependencias** | `TECH-004`, `TECH-007` |
| **Labels** | `P0-critico`, `tipo:spike`, `fase-0`, `area:fisica-jolt`, `area:godot` |

##### Contexto de Negocio y Técnico
En Godot 4.7.2 + Jolt Physics existen tres riesgos empíricos que no pueden asumirse desde documentación: (1) cómo reubica `JoltBody3D` su pivote interno y su velocidad lineal cuando cambia dinámicamente `center_of_mass` (si Jolt ya compensa internamente, sumar manualmente $\Delta\mathbf{v} = \boldsymbol{\omega} \times \Delta\mathbf{r}_{\text{CoM}}$ duplica el impulso y genera energía fantasma); (2) confirmar que subir `max_linear_velocity` a `5000 m/s` elimina el frenado mágico a `500 m/s` de etapas descartadas; y (3) comprobar que un PID TVC con término derivativo alimentado únicamente por $\boldsymbol{\omega}$ medida no vibra ante actualizaciones discretas de masa/CoM. Este Spike (timebox estricto: **14 h**) resuelve estas preguntas en `FEAT-03` antes de construir `US-001`.

##### Especificación Detallada
Ejecutar un experimento controlado en `src/GodotGame/Scenes/JoltPivotValidation.tscn` con `JoltPivotTest.cs` para responder de forma empírica y medible 4 preguntas técnicas y congelar los resultados en **`docs/adr/ADR-007-jolt-com-pivot-and-tvc.md`**.

### Preguntas técnicas a responder (Timebox estricto: 14 h)
1. **Pivote de `JoltBody3D` al mutar `CenterOfMass`:** instanciar un `RigidBody3D` compuesto en gravedad cero (`CENTER_OF_MASS_MODE_CUSTOM`) con rotación $\boldsymbol{\omega} = (0, 0, 1\text{ rad/s})$ y velocidad lineal $\mathbf{v} = (0, 0, 0)$. Desplazar `CenterOfMass` `+2,0 m` a lo largo del eje longitudinal en 1 paso y medir: (a) posición mundial del nodo, (b) posición mundial del nuevo CoM, (c) `LinearVelocity` y `AngularVelocity` antes y después, (d) momento angular y energía cinética. Determinar si corresponde o NO aplicar compensación manual $\Delta\mathbf{v} = \boldsymbol{\omega} \times \Delta\mathbf{r}_{\text{CoM}}$.
2. **Frecuencia de actualización de `Mass`/`CenterOfMass`/`Inertia`:** medir el coste en microsegundos de actualizar propiedades másicas cada tick (60 Hz) vs cada `0,5 %` de cambio de masa (evitando reconstruir `OffsetCenterOfMassShape` mientras el cuerpo está apoyado en suelo/patas).
3. **Validación de `max_linear_velocity = 5000.0`:** lanzar dos cuerpos desacoplados a `800 m/s` y `1.500 m/s` en gravedad cero y verificar que mantienen velocidad constante sin clamping en `500 m/s`.
4. **Estabilidad del PID TVC:** implementar un controlador PID de gimbal (`±6°`) donde el término derivativo usa exclusivamente `state.AngularVelocity` ($\boldsymbol{\omega}$ medida) en lugar de `d(error)/dt`, sometido a un escalón de desplazamiento de CoM de `+0,5 m` y caída de inercia del `70 %`.

### Regla estricta de colisionadores
- Todos los `CollisionShape3D` hijos del cuerpo compuesto deben operar estrictamente con `Scale = Vector3.One` (`1,1,1`), variando dimensiones únicamente en el recurso `CylinderShape3D`/`BoxShape3D`.

##### Plan de Implementación
1. Crear escena aislada `src/GodotGame/Scenes/JoltPivotValidation.tscn` y script `src/GodotGame/Core/JoltPivotTest.cs` (referenciando `SimCore` `RocketMassSteiner`).
2. Ejecutar Experimento 1 (cambio de `CenterOfMass` en rotación pura en vacío) y registrar tabla CSV/log de posición, velocidad lineal, angular y energía antes/después del cambio.
3. Ejecutar Experimento 2 (benchmark de actualización de `Mass`/`CenterOfMass`/`Inertia` cada tick vs umbral `0,5 %` y prueba de estabilidad apoyado en plataforma) y Experimento 3 (`max_linear_velocity = 5000.0` a `800` y `1.500 m/s`).
4. Ejecutar Experimento 4 (PID TVC con D-term = $-K_d \cdot \boldsymbol{\omega}$ y ganancia escalada por inercia instantánea $I(t)$) midiendo sobreimpulso y ausencia de dientes de sierra ante cambios de CoM.
5. Redactar y congelar `docs/adr/ADR-007-jolt-com-pivot-and-tvc.md` con métricas medidas, conclusión definitiva sobre la compensación $\Delta\mathbf{v}$ y contrato exacto que implementará `US-001`.

##### Alcance
- **Qué entra (In Scope):**
  - Escena experimental `JoltPivotValidation.tscn` y script `JoltPivotTest.cs` en Godot 4.7.2 .NET.
  - Medición empírica del pivote `JoltBody3D`, `max_linear_velocity = 5000.0`, política de actualización CoM y PID TVC por $\boldsymbol{\omega}$.
  - Documento de decisión `docs/adr/ADR-007-jolt-com-pivot-and-tvc.md`.
- **Qué queda fuera (Out of Scope):**
  - Implementación del origen flotante *Krakensbane* completo y escena de despegue 2 etapas (cubiertos en `US-001`).
  - Aerodinámica de Barrowman o atmósfera visual.
  - Optimización definitiva de GC de campaña.

##### Entregables
- `src/GodotGame/Scenes/JoltPivotValidation.tscn`
- `src/GodotGame/Core/JoltPivotTest.cs`
- `docs/adr/ADR-007-jolt-com-pivot-and-tvc.md` con tabla de mediciones y fórmula final de actualización.

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Que el spike se extienda más allá del timebox intentando construir el controlador completo de vuelo. | Limitar estrictamente el código a las 4 pruebas aisladas en gravedad cero/rampa plana y cortar al cumplirse las 14 h entregando `ADR-007`. |
| Saltos de contacto (*jitter* o hundimiento) al mutar `CenterOfMass` mientras el cohete reposa sobre una superficie sólida. | Probar explícitamente el caso apoyado en rampa dentro del Experimento 2 y documentar la guarda que congela mutaciones de `CenterOfMass` mientras `Grounded_Clamped`. |

##### Criterios de Aceptación
- [ ] `docs/adr/ADR-007-jolt-com-pivot-and-tvc.md` documenta con datos medidos el comportamiento exacto de `JoltBody3D` al desplazar `CenterOfMass` y prescribe la fórmula definitiva (sin duplicar $\Delta\mathbf{v} = \boldsymbol{\omega} \times \Delta\mathbf{r}_{\text{CoM}}$).
- [ ] La prueba de velocidad confirma que cuerpos dinámicos a `800 m/s` y `1.500 m/s` mantienen su velocidad exacta (error `< 0,01 %`) con `max_linear_velocity = 5000.0`.
- [ ] El prototipo de PID TVC con D-term exclusivamente sobre $\boldsymbol{\omega}$ medida mantiene oscilación `< 0,2°` tras saltos discretos de CoM/inercia.
- [ ] Consola de Godot registra `0` warnings de Jolt sobre colisionadores no uniformes (`Scale == (1,1,1)` en todos los `CollisionShape3D`).

##### Verificación QA
Revisión formal de `ADR-007` y ejecución reproducible de `JoltPivotValidation.tscn` durante `QA-001`.

##### Referencias
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 2.2 #4: Trampas ocultas de Jolt)`
- `Simulador Espacial Realista en Godot.md (Secciones 'Jolt Physics: reglas operativas' y 'RigidBody3D compuesto')`
- `docs/backlog/SPRINT_0_DETALLADO.md (Sección 6: ADR-002 y Sección 7)`

---

<a id="us-001"></a>
#### [US-001] Lanzar un cohete de 2 etapas desde JSON con Krakensbane sin jitter y telemetría 64-bit

| Campo | Valor |
| :--- | :--- |
| **ID** | `US-001` |
| **Tipo** | User Story |
| **Épica** | EP-01 — Cimientos de Ingeniería, SimCore net8.0 y Calibración Física 1:5 |
| **Feature** | FEAT-03 — Persistencia JSON v1, Vertical Slice Jolt/Krakensbane y Go/No-Go #1 |
| **Milestone / Sprint** | `M0` / Sprint 0 |
| **Prioridad / Estado** | `P0` / `Ready` |
| **Estimación / SP** | `14 h` / `5 SP` |
| **Dependencias** | `TECH-005`, `TECH-006`, `SPIKE-001` |
| **Labels** | `P0-critico`, `tipo:user-story`, `fase-0`, `area:godot`, `area:fisica-jolt` |

##### Contexto de Negocio y Técnico
Antes de invertir cientos de horas en el terreno esférico planetario (Fase 1A) o en el editor VAB (Fase 2), el proyecto debe demostrar de manera tangible en Godot 4.7.2 .NET que toda la cadena física central funciona al unísono: carga de nave desde JSON v1 (`TECH-007`), atmósfera + De Laval + Steiner + leyes 1:5 (`TECH-003`..`TECH-005`), propagación 64-bit (`TECH-006`) y las reglas empíricas de Jolt Physics (`SPIKE-001`). `US-001` entrega el Vertical Slice jugable de despegue de `FEAT-03` y valida `KrakensbaneManager` con cero *jitter*.

##### Historia de Usuario
- **Como** desarrollador e ingeniero de vuelo
- **Quiero** lanzar un cohete de 2 etapas definido en JSON en una escena Vertical Slice con Krakensbane
- **Para** pueda validar de forma tangible la integración entre SimCore 64-bit, Jolt Physics y el origen flotante antes de construir el planeta esférico

##### Especificación Detallada
Construir la escena ejecutable `src/GodotGame/Scenes/VerticalSlice2Stage.tscn` y sus controladores 100 % C# en `src/GodotGame/Core/` integrando `SimCore` y `Jolt Physics` con un cohete caja de 2 etapas cargado desde `src/GodotGame/Data/rocket_box_2stage.json`.

### Flujo de usuario paso a paso
1. **Inicialización en plataforma:** al abrir `VerticalSlice2Stage.tscn`, `CraftSpawner.cs` lee `rocket_box_2stage.json` mediante `PersistenceService`, construye un único `RigidBody3D` compuesto (`CanSleep = false`, `CenterOfMassMode = Custom`, colisionadores en escala `1,1,1`) con mallas caja diferenciadas por etapa y lo posiciona en la rampa.
2. **Ignición y ascenso (Etapa 1):** el usuario ajusta acelerador (`Shift`/`Ctrl` o `Z`/`X`) y pulsa `Space` para encender `engine_s1` (`1.100 kN` vac, Kerolox). En `_IntegrateForces(PhysicsDirectBodyState3D state)`, `VesselPhysicsController` consulta `Atmosphere1976`, `DeLavalSummerfield` y `RocketMassSteiner` (actualizando `Mass`/`CenterOfMass`/`Inertia` según la regla de `ADR-007`) y aplica empuje y TVC PID (`±6°`, D-term = $\boldsymbol{\omega}$ medida) sin asignaciones GC.
3. **Rebases de Origen Flotante (`KrakensbaneManager.cs`):** cada vez que el vehículo se aleja `> 2.000 m` del origen local `(0,0,0)`, `KrakensbaneManager` acumula el desplazamiento en el origen global `Vector3D` de 64 bits y traslada atómicamente todos los cuerpos físicos, cámara y referencias de escena hacia `(0,0,0)` en el mismo tick físico.
4. **Staging supersónico (`> 600 m/s`):** al agotar etapa 1 o pulsar `Space`, se divide el grafo en 2 subgrafos conexos, se instancia un nuevo `RigidBody3D` para la etapa 1 descartada aplicando el impulso de `decoupler_s1` (`1.500 N·s`), y se enciende `engine_s2` (`180 kN` vac). Gracias a `max_linear_velocity = 5000.0`, la etapa descartada se separa limpiamente.
5. **HUD de telemetría 64-bit (`DebugTelemetryHud.cs`):** muestra en pantalla (sin concatenación abusiva de strings): altitud ASL/AGL (m), velocidad 64-bit (m/s), Mach, presión dinámica $q$ (kPa), $I_{sp}$ efectivo (s), empuje (kN), CoM local (m), contador de rebases *Krakensbane* y estado de alerta Summerfield.

### Casos borde obligatorios
- **Encendido con TWR < 1:** si el usuario fija acelerador bajo (`TWR < 1`), el cohete quema propelente en la rampa sin hundirse ni vibrar hasta que el aligeramiento eleva `TWR > 1`.
- **Apagado por agotamiento:** al llegar el propelente de etapa 1 a `0 kg`, el empuje cae a exactamente `0 N` sin valores negativos de masa ni `NaN`.

##### Plan de Implementación
1. Implementar `src/GodotGame/Core/KrakensbaneManager.cs` manteniendo posición/velocidad absolutas en `Vector3D` (64 bits) y rebase atómico cada `2.000 m` sobre cuerpos registrados y cámara.
2. Implementar `src/GodotGame/Core/CraftSpawner.cs` leyendo `rocket_box_2stage.json` para instanciar un único `RigidBody3D` compuesto con `CollisionShape3D` en escala `(1,1,1)` y separación dinámica de subgrafos en *staging*.
3. Implementar `src/GodotGame/Core/VerticalSliceFlightController.cs` acoplando `Atmosphere1976`, `DeLavalSummerfield`, `RocketMassSteiner`, `SimRulesConfig` (1:5) y el PID TVC de `ADR-007` dentro de `_IntegrateForces` con cero asignaciones en heap.
4. Implementar `src/GodotGame/Core/DebugTelemetryHud.cs` (actualizando etiquetas con buffer/formato controlado a 10–15 Hz para evitar basura GC) y montar `src/GodotGame/Scenes/VerticalSlice2Stage.tscn`.
5. Ejecutar pruebas de vuelo completo superando `600 m/s` y `>= 3` rebases (`> 6 km` de recorrido), verificando consola limpia y telemetría consistente con `SimCore`.

##### Alcance
- **Qué entra (In Scope):**
  - Escena `VerticalSlice2Stage.tscn` con cohete caja de 2 etapas cargado desde JSON v1.
  - `KrakensbaneManager` (origen flotante 64 bits con rebase cada `2.000 m`).
  - Vuelo propulsado con De Laval, actualización dinámica de masa/CoM/inercia (Steiner) y staging supersónico (`> 600 m/s`).
  - HUD mínimo de telemetría 64-bit y controles básicos (acelerador, pitch/yaw, staging).
- **Qué queda fuera (Out of Scope):**
  - Planeta esférico Cube-Sphere, horizonte curvo o shader Rayleigh (Fase 1A Sprint 1).
  - Aerodinámica 360° de Barrowman/Newton o modo `On-Rails` completo (Fase 1A Sprint 2).
  - Modelos 3D definitivos de Blender, VFX de plumas o audio (Fase 2 Sprint 8).

##### Entregables
- `src/GodotGame/Scenes/VerticalSlice2Stage.tscn`
- `src/GodotGame/Core/KrakensbaneManager.cs`
- `src/GodotGame/Core/CraftSpawner.cs`
- `src/GodotGame/Core/VerticalSliceFlightController.cs`
- `src/GodotGame/Core/DebugTelemetryHud.cs`

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Salto visual de 1 frame de la cámara al ejecutar un rebase de *Krakensbane* si la cámara interpola posición global. | Mantener la cámara como hija de un rig sincronizado con el rebase atómico en `_PhysicsProcess` y resetear la interpolación física (`ResetPhysicsInterpolation()`) en el tick de rebase. |
| Auto-colisión destructiva entre etapa 1 descartada y tobera de etapa 2 en el frame exacto del desacople. | Aplicar el impulso de separación (`1.500 N·s`) opuesto entre ambos cuerpos y añadir un periodo de gracia de colisión mutua (`AddCollisionExceptionWith`) de `0,25 s` tras el staging. |

##### Criterios de Aceptación
- [ ] Dado el cohete de 2 etapas cargado desde `rocket_box_2stage.json` en la rampa de `VerticalSlice2Stage.tscn`, Cuando el usuario aplica acelerador máximo (`TWR > 1,3`) y activa ignición, Entonces el vehículo despega y asciende como un único `RigidBody3D` compuesto sin *wobble*, actualizando `Mass`, `CenterOfMass` e `Inertia` según `ADR-007` mientras $I_{sp}$ y empuje crecen conforme cae la presión atmosférica.
- [ ] Dado el cohete ascendiendo a velocidad `> 600 m/s`, Cuando el usuario ejecuta el *staging* de la primera etapa, Entonces se instancia la etapa descartada como un nuevo `RigidBody3D` con impulso de separación y esta se aleja limpiamente sin frenado artificial en `500 m/s` ni auto-colisión fantasma.
- [ ] Dado un vuelo continuo que supera `6.000 m` de recorrido, Cuando `KrakensbaneManager` ejecuta `>= 3` rebases de origen cada `2.000 m`, Entonces no se produce ningún salto de cámara, temblor visual ni discontinuidad en velocidad/altitud 64-bit, y el HUD refleja altitud, velocidad, Mach, $q$, $I_{sp}$ y contador de rebases consistentes con `SimCore`.
- [ ] Dado el cohete en plataforma con acelerador parcial (`TWR < 1`) o al agotarse el propelente de etapa 1 (`0 kg`), Cuando continúa la simulación física, Entonces el vehículo no se hunde en la rampa ni genera masas negativas/`NaN` y el empuje cae exactamente a `0 N` al vaciarse el tanque.

##### Verificación QA
Prueba de vuelo guiada de 2 minutos en `VerticalSlice2Stage.tscn` validando los 4 escenarios Gherkin, consola limpia de Godot y perfilado GC en Visual Studio 2026 durante `QA-001`.

##### Referencias
- `docs/backlog/SPRINT_0_DETALLADO.md (Sección 5.2 y Sección 8 punto 9)`
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 2.2 #4 y Sección 7)`
- `docs/adr/ADR-002 y docs/adr/ADR-007 (generado en SPIKE-001)`

---

<a id="qa-001"></a>
#### [QA-001] QA Sprint 0: Plan maestro de QA, auditoría de suite NASA/1:5, validación de pivote Jolt y perfilado GC

| Campo | Valor |
| :--- | :--- |
| **ID** | `QA-001` |
| **Tipo** | QA Task |
| **Épica** | EP-01 — Cimientos de Ingeniería, SimCore net8.0 y Calibración Física 1:5 |
| **Feature** | FEAT-03 — Persistencia JSON v1, Vertical Slice Jolt/Krakensbane y Go/No-Go #1 |
| **Milestone / Sprint** | `M0` / Sprint 0 |
| **Prioridad / Estado** | `P0` / `Ready` |
| **Estimación / SP** | `10 h` / `3 SP` |
| **Dependencias** | `US-001` |
| **Labels** | `P0-critico`, `tipo:qa`, `fase-0`, `area:qa` |

##### Contexto de Negocio y Técnico
Conforme a la política de QA continua (`DOR_Y_DOD.md`), cada sprint cierra con una auditoría formal que protege las invariantes matemáticas, físicas y de rendimiento antes de habilitar el siguiente hito. En Sprint 0, cualquier desviación en NASA 1976, leyes 1:5, Variables Universales, persistencia o asignaciones GC dentro de `_IntegrateForces` se propagaría a toda la Fase 1A. `QA-001` ejecuta la validación integral de `FEAT-01`..`FEAT-03` y produce la evidencia obligatoria para `GATE-01`.

##### Especificación Detallada
Establecer el Plan Maestro de QA de Capítulo 1 y ejecutar la auditoría completa del Sprint 0 sobre la build de `ExploradorEspacial.sln` + `GodotGame` en la PC objetivo (Ryzen 5 5500, 16 GB RAM, RTX 3050 6 GB).

### Matriz de Casos de Prueba obligatoria
| ID | Área | Escenario / Entrada | Herramienta | Umbral / Resultado Esperado |
| :--- | :--- | :--- | :--- | :--- |
| **TC-01** | Entorno | `dotnet --list-sdks`, arranque Godot 4.7.2 Vulkan, breakpoint en `_Ready()` (`exe` GUI) | PowerShell + VS 2026 / VS Code | SDKs `8.0.x` + `10.0.401`, Vulkan 1.4 activo, breakpoint frena, `0` tools Nivel 3 |
| **TC-02** | Arquitectura | `dotnet build` y `dotnet test` sobre `ExploradorEspacial.sln` + inspección `.csproj` | CLI `.NET 8.0` | `0` errores, `0` warnings, `0` refs Godot en `SimCore`, suite verde `< 1,0 s` |
| **TC-03** | Atmósfera | 8 altitudes NASA 1976 (`1:1`) + barrido `0–120 km` en `1:5` (`0,78×`) | `SimCore.Tests` (`xUnit`) | Error `< 0,1 %` NASA 1:1; monotonicidad estricta 1:5; `0 B` heap |
| **TC-04** | Masa/Propulsión | Cohete `146 t`, Tsiolkovski 1–4 etapas, De Laval SL→Vac, Summerfield $P_e < 0,35 P_a$ | `SimCore.Tests` (`xUnit`) | CoM `8,74→15,58 m`, inercia `-70 %`, `MR=19,99`, alerta Summerfield activa |
| **TC-05** | Escala 1:5 y TPS | SSTO Acero 301 vs 2 etapas LEO vs 3–4 etapas Al-Li/Hydrolox + Sutton-Graves `×11,18` | `SimCore.Tests` (`xUnit`) | SSTO imposible, `13,64` y `161,2 W/cm²`, `LI-900` falla / `Avcoat` sobrevive |
| **TC-06** | Orbital / SOI | 100 órbitas $e=0, 0.7, 0.9999, 1, 1.4$ + 10 TLI a `100.000×` con Brent | `SimCore.Tests` (`xUnit`) | `0 NaN`, deriva `< 1e-10`, SOI `66.194 km`, detección `< 0,1 s`, `0` tunneling |
| **TC-07** | Persistencia | Round-trip `SaveGameV1`, `SurfaceState` con rotación `180°`, 4 JSON corruptos | `SimCore.Tests` (`xUnit`) | Precisión `<= 1e-15`, `0 m` deriva superficial, rechazo controlado sin crash |
| **TC-08** | Jolt + Slice | `JoltPivotValidation.tscn` + vuelo 2 min en `VerticalSlice2Stage.tscn` (>600 m/s, 3+ rebases) | Godot 4.7.2 + *Visible Collision Shapes* | `ADR-007` verificado, `0` warnings Jolt, `0` jitter en rebases, staging limpio |
| **TC-09** | Memoria GC | Sesión continua de 2 min en `VerticalSlice2Stage.tscn` bajo profiler `.NET` | VS 2026 Diagnostic Tools / `dotnet-trace` | **`0` pausas GC Gen2**, asignaciones en `_IntegrateForces` nulas/despreciables (`< 1 KB/s`) |

### Plantilla de Evidencia QA (a adjuntar en el issue y en `docs/qa/QA-001_report.md`)
- Commit hash, versión exacta de `.NET 8` y Godot 4.7.2, tabla Pass/Fail `TC-01`..`TC-09`, métricas reales (tiempo `dotnet test`, FPS, RAM, GC Gen0/1/2), lista de bugs abiertos (`P0`–`P3`) y firma de cierre.

##### Plan de Implementación
1. Crear `docs/qa/QA_MASTER_PLAN.md` definiendo la estructura de reportes de Sprint 0..10 y nomenclatura de defectos (`P0`–`P3`).
2. Ejecutar `TC-01`..`TC-07` en CLI (`dotnet build`, `dotnet test --verbosity normal`) y guardar el log `.trx`.
3. Ejecutar `TC-08` en Godot 4.7.2 con *Visible Collision Shapes* habilitado sobre `JoltPivotValidation.tscn` y `VerticalSlice2Stage.tscn`.
4. Ejecutar `TC-09` adjuntando Visual Studio 2026 Diagnostic Tools (o `dotnet-trace collect`) durante 2 min de vuelo activo en `VerticalSlice2Stage.tscn`, exportando resumen de asignaciones y conteo GC Gen0/Gen1/Gen2.
5. Registrar cualquier defecto hallado como issue/nota con severidad `P0`–`P3`, re-verificar fixes y publicar `docs/qa/QA-001_report.md`.

##### Alcance
- **Qué entra (In Scope):**
  - Plan Maestro de QA (`docs/qa/QA_MASTER_PLAN.md`).
  - Ejecución completa de la matriz `TC-01`..`TC-09` de Sprint 0.
  - Perfilado de memoria gestionada y pausas GC en Visual Studio 2026 Diagnostic Tools / `dotnet-trace`.
  - Reporte formal `docs/qa/QA-001_report.md` y triage de defectos.
- **Qué queda fuera (Out of Scope):**
  - Capturas GPU RenderDoc (entran en `QA-002` con el terreno esférico y Rayleigh).
  - Pruebas de *playtesting* externo (Sprint 10 `QA-012`).
  - Corrección de código de producción (si se hallan bugs, vuelven al ítem técnico correspondiente).

##### Entregables
- `docs/qa/QA_MASTER_PLAN.md`
- `docs/qa/QA-001_report.md` con tabla `TC-01`..`TC-09` y métricas medidas
- Evidencia de `dotnet test` (`.trx` o resumen) y captura/resumen de perfilado GC VS 2026

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Confiar solo en el profiler interno de Godot, que no inspecciona el heap administrado de .NET y oculta asignaciones por frame. | Exigir obligatoriamente medición con Visual Studio 2026 Diagnostic Tools o `dotnet-trace` en `TC-09`. |
| Aceptar warnings menores de Jolt o pequeños saltos en rebases como 'ya lo arreglaremos luego'. | Aplicar política cero-tolerancia de `DOR_Y_DOD.md`: todo fallo físico/jitter o fallo de test NASA es severidad `P0` y bloquea `GATE-01`. |

##### Criterios de Aceptación
- [ ] Matriz `TC-01`..`TC-09` ejecutada al 100 % sobre un commit limpio de `main` con evidencias trazables en `docs/qa/QA-001_report.md`.
- [ ] 100 % de la suite `SimCore.Tests` (NASA 1:1, balance 1:5, Variables Universales, SOI Brent, Persistencia v1) pasa en verde en `< 1,0 s`.
- [ ] El perfilado en Visual Studio 2026 Diagnostic Tools / `dotnet-trace` durante 2 min continuos en `VerticalSlice2Stage.tscn` registra `0` pausas GC Gen2 y asignaciones despreciables en `_IntegrateForces`.
- [ ] Cero defectos abiertos de severidad `P0` o `P1` al cerrar `QA-001`.

##### Verificación QA
Auto-verificado mediante revisión de evidencias adjuntas en `docs/qa/QA-001_report.md`, log de `dotnet test` y métricas del profiler GC como entrada directa a `GATE-01`.

##### Referencias
- `docs/backlog/DOR_Y_DOD.md (Sección 5: Política y Estrategia de QA y Clasificación de Severidades)`
- `docs/backlog/SPRINT_0_DETALLADO.md (Sección 8: Plan de QA del Sprint 0 y Checklist de 10 puntos)`

---

<a id="gate-01"></a>
#### [GATE-01] Gate Go/No-Go #1: auditoría integral y aprobación formal de cierre de Fase 0

| Campo | Valor |
| :--- | :--- |
| **ID** | `GATE-01` |
| **Tipo** | Gate |
| **Épica** | EP-01 — Cimientos de Ingeniería, SimCore net8.0 y Calibración Física 1:5 |
| **Feature** | FEAT-03 — Persistencia JSON v1, Vertical Slice Jolt/Krakensbane y Go/No-Go #1 |
| **Milestone / Sprint** | `M0` / Sprint 0 |
| **Prioridad / Estado** | `P0` / `Ready` |
| **Estimación / SP** | `6 h` / `2 SP` |
| **Dependencias** | `QA-001` |
| **Labels** | `P0-critico`, `tipo:gate`, `fase-0`, `area:qa` |

##### Contexto de Negocio y Técnico
La estrategia 'Dos Productos / Capítulo 1 primero' protege el proyecto contra acumulación silenciosa de deuda arquitectónica mediante 3 Gates formales `Go/No-Go`. `GATE-01` audita el cierre de `M0` (Fase 0 / `EP-01`): demostrar que el entorno, `SimCore` `net8.0`, las leyes de escalado `1:5`, Jolt Physics y *Krakensbane* son sólidos antes de comprometer 400+ horas en el planeta esférico y el vuelo orbital de `M1A`.

##### Especificación Detallada
Ejecutar el protocolo formal de auditoría y decisión **`Go/No-Go #1`** al concluir `QA-001`, verificando los 10 criterios de salida de `SPRINT_0_DETALLADO.md` Sección 8 y registrando el acta definitiva.

### Protocolo de Auditoría Formal
1. **Verificación de completitud de Milestone `M0`:** confirmar en GitHub Projects v2 que `TECH-001`..`TECH-007`, `SPIKE-001`, `US-001` y `QA-001` están en columna `Done` cumpliendo el 100 % de su DoD.
2. **Revisión de Evidencias Obligatorias:**
   - Reporte `docs/qa/QA-001_report.md` (`TC-01`..`TC-09` en verde, `0` bugs `P0`/`P1`).
   - `docs/adr/ADR-001`..`ADR-007` presentes y consistentes con el código real.
   - Log limpio de `dotnet test` (`< 1 s`) y evidencia GC Gen2 = `0`.
   - Demostración reproducible en vivo de `VerticalSlice2Stage.tscn` (staging `> 600 m/s` + 3+ rebases sin *jitter*).
3. **Métrica de Desviación de Esfuerzo:** registrar horas reales invertidas en Sprint 0 frente a las `134 h` planificadas (rango `100–150 h`) para calibrar la velocidad de `M1A`.

### Regla de Decisión `GO` vs `NO-GO`
- **`GO` (Aprobado):** 10/10 puntos del checklist en verde, `0` bugs `P0`/`P1` abiertos y `ADR-001`..`ADR-007` firmados → habilita pasar `SPIKE-002` y Sprint 1 (`M1A`) a columna `Ready`.
- **`GO CONDICIONAL`:** máximo 1 defecto `P2` menor con mitigación documentada que no compromete `SimCore` ni Jolt; se agenda en Sprint 1.
- **`NO-GO` (Bloqueado):** cualquier fallo en `SimCore.Tests`, *jitter* no resuelto en *Krakensbane*, pausas GC Gen2 en física o `P0`/`P1` abierto → **prohibido iniciar `M1A`**; abrir plan de remediación acotado en Sprint 0 bis hasta re-auditar.

##### Plan de Implementación
1. Auditar el tablero de GitHub Projects v2 verificando que los 10 ítems previos de `M0` estén en `Done` y con DoD completa.
2. Revisar punto por punto los 10 ítems del checklist `Go/No-Go #1` en `SPRINT_0_DETALLADO.md` contra las evidencias de `QA-001`.
3. Comparar horas reales vs `134 h` estimadas y documentar ajustes de capacidad o riesgos detectados para `M1A`.
4. Redactar y commitear `docs/gates/GATE-01_decision.md` con dictamen explícito (`GO` / `NO-GO`), evidencias enlazadas y, si es `GO`, mover el Milestone `M0` a cerrado y refinar Sprint 1 a `Ready`.

##### Alcance
- **Qué entra (In Scope):**
  - Auditoría integral de cierre de `M0` (Fase 0).
  - Verificación de los 10 puntos del checklist `Go/No-Go #1` y evidencias de `QA-001`.
  - Acta formal `docs/gates/GATE-01_decision.md` y registro de desviación de horas.
  - Plan de remediación formal si el veredicto resulta `NO-GO`.
- **Qué queda fuera (Out of Scope):**
  - Desarrollo de nuevas funcionalidades técnicas de `M1A`.
  - Refactorizaciones no bloqueantes que correspondan a Sprint 1.

##### Entregables
- `docs/gates/GATE-01_decision.md` (acta firmada con checklist 10/10, horas reales vs planificadas y dictamen `GO`/`NO-GO`).
- Cierre formal del Milestone `M0` en GitHub y habilitación de Sprint 1 (`M1A`) en caso `GO`.

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Aprobar `GATE-01` por impaciencia arrastrando un fallo sutil de pivote Jolt o de escalado 1:5 hacia Fase 1A. | Tratar el veredicto `NO-GO` como regla automática ante cualquier ítem fallido de los 10 puntos obligatorios sin excepciones tácitas. |
| No registrar las horas reales de Sprint 0, perdiendo la oportunidad de recalibrar la estimación del resto del Capítulo 1. | Exigir sección obligatoria de 'Horas Reales vs Planificadas (`134 h`)' dentro de `GATE-01_decision.md`. |

##### Criterios de Aceptación
- [ ] 100 % de los ítems `P0` de `M0` (`TECH-001`..`TECH-007`, `SPIKE-001`, `US-001`, `QA-001`) están en estado `Done` con sus checklists de aceptación verificados.
- [ ] Los 10 puntos del checklist `Go/No-Go #1` en `SPRINT_0_DETALLADO.md` cuentan con evidencia directa verificada (`Pass`).
- [ ] `docs/gates/GATE-01_decision.md` está commiteado en el repositorio con dictamen explícito (`GO` o `NO-GO` + plan de remediación) y balance de horas reales vs `134 h`.
- [ ] En caso de `GO`, el Milestone `M0` se cierra formalmente en GitHub y los ítems de Sprint 1 quedan habilitados para refinamiento `Ready`.

##### Verificación QA
Auditoría cruzada del checklist de 10 puntos contra `docs/qa/QA-001_report.md`, `ADR-001`..`ADR-007` y demostración en vivo de `VerticalSlice2Stage.tscn`.

##### Referencias
- `docs/backlog/SPRINT_0_DETALLADO.md (Sección 8: Checklist Verificable de Salida — Gate Go/No-Go #1)`
- `docs/backlog/DOR_Y_DOD.md (Sección 3.2 y 4.2: DoR/DoD para Gate)`
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 4: Diagrama Go/No-Go #1)`

---

### Milestone `M1A` — M1A — Fase 1A: Vertical Slice Tierra -> Luna Procedural

<a id="spike-002"></a>
#### [SPIKE-002] Spike de 4 h y arquitectura de Viewport Único Forward+ con Reverse-Z y Earthshine

| Campo | Valor |
| :--- | :--- |
| **ID** | `SPIKE-002` |
| **Tipo** | Spike |
| **Épica** | EP-02 — Simulación Orbital y Vuelo Completo Tierra–Luna Procedural |
| **Feature** | FEAT-04 — Planetas Esféricos Cube-Sphere, Reverse-Z y Atmósfera Rayleigh |
| **Milestone / Sprint** | `M1A` / Sprint 1 |
| **Prioridad / Estado** | `P0` / `Backlog` |
| **Estimación / SP** | `16 h` / `5 SP` |
| **Dependencias** | `GATE-01` |
| **Labels** | `P0-critico`, `tipo:spike`, `fase-1a`, `area:shaders-vfx`, `area:godot` |

##### Contexto de Negocio y Técnico
Mostrar simultáneamente un cohete de 20 m en primer plano (1:1) y la Tierra/Luna a cientos de miles de kilómetros sin recortes del plano lejano ni *Z-fighting* suele resolverse con Dual-Viewport (`World3D` separado con `transparent_bg=true`). Sin embargo, sobre una NVIDIA RTX 3050 (6 GB VRAM), Dual-Viewport duplica buffers Forward+, degrada *Bloom/Tonemap* sobre plumas semitransparentes y provoca el bug del 'cohete negro' (sin iluminación hemisférica *Earthshine* desde el planeta). `SPIKE-002` (timebox estricto: 16 h, con prototipo decisorio en las primeras 4 h) valida empíricamente un **Viewport Único Forward+ con Reverse-Z** antes de construir `PlanetQuadtreeLOD` (`TECH-008`) y Rayleigh (`US-002`).

##### Especificación Detallada
Construir un prototipo controlado en `src/GodotGame/Scenes/SingleViewportReverseZSpike.tscn` y medir en **RenderDoc** la viabilidad de renderizar en un único `Viewport` Forward+ (con búfer **Reverse-Z** nativo de Godot 4.7.2) tanto la escena física local 1:1 como los astros proyectados en *Scaled Space* (`10–50 km` relativos a la cámara).

### Preguntas técnicas a responder (Timebox: prototipo 4 h + medición RenderDoc + arquitectura = 16 h)
1. **Precisión de profundidad Reverse-Z:** con `Camera3D.Near = 0.05–0.1 m` y `Camera3D.Far = 100.000 m`, ubicar la nave a `0–50 m` y los cuerpos escalados Tierra/Luna en una cáscara de `10–50 km` (factor de escala dinámico $k_{\text{scaled}}$ manteniendo el diámetro angular exacto desde el vector 64-bit $\mathbf{r}_{\text{body}} - \mathbf{r}_{\text{cam}}$). Verificar `0` Z-fighting en órbita LEO (`100–200 km` en 1:5) y en tránsito lunar (`76.880 km` en 1:5).
2. **Iluminación hemisférica *Earthshine*:** implementar un `SkyShader` / `Environment` dinámico que actualice el hemisferio iluminado reflejado por el planeta bajo la nave según el ángulo Sol–Planeta–Nave, eliminando la 'panza negra' en órbita diurna.
3. **Presupuesto VRAM y Post-Procesado:** comparar en **RenderDoc** sobre RTX 3050 (1080p) el consumo de buffers Forward+, *Glow/Bloom*, *ACES Tonemap* y tiempo de GPU frente a una escena Dual-Viewport equivalente.
4. **Transición Scaled Space ↔ Terreno Local 1:1:** definir el umbral de transición continua (ej. `AGL = 15–25 km` en 1:5) y el contrato `IScaledSpaceProjection` para `TECH-008` y `US-002`.

### Entregable de decisión
- Congelar en **`docs/adr/ADR-008-single-viewport-reverse-z.md`** la arquitectura definitiva (Viewport Único vs Dual-Viewport solo si se demuestra bloqueo duro en RenderDoc).

##### Plan de Implementación
1. Instalar `RenderDoc` (`winget install BaldurKarlsson.RenderDoc`) y crear `src/GodotGame/Scenes/SingleViewportReverseZSpike.tscn` con nave local 1:1, esferas Tierra/Luna proyectadas a `10–50 km` y cámara orbital controlada.
2. Implementar `src/GodotGame/Core/ScaledSpaceCameraRig.cs` proyectando posiciones/radios 64-bit hacia la cáscara `10–50 km` con proyección angular exacta y sincronizado con `KrakensbaneManager`.
3. Implementar un `SkyShader` hemisférico de *Earthshine* dependiente de la dirección solar y la normal nadir del planeta, probando sobre la panza de la nave en LEO con *Glow/Bloom* y material semitransparente de pluma dummy.
4. Capturar 2 frames en RenderDoc a 1080p en RTX 3050 (LEO y aproximación lunar), registrando precisión del depth buffer Reverse-Z, VRAM de render targets y tiempo de GPU.
5. Documentar métricas, capturas y contrato `IScaledSpaceProjection` en `docs/adr/ADR-008-single-viewport-reverse-z.md`.

##### Alcance
- **Qué entra (In Scope):**
  - Prototipo funcional Viewport Único Forward+ + Reverse-Z en Godot 4.7.2 .NET.
  - Proyección angular exacta en cáscara `10–50 km` desde coordenadas 64-bit.
  - Iluminación hemisférica *Earthshine* y compatibilidad con *Bloom/Tonemap*.
  - Captura RenderDoc y `docs/adr/ADR-008-single-viewport-reverse-z.md`.
- **Qué queda fuera (Out of Scope):**
  - Terreno Cube-Sphere Quadtree completo (`TECH-008`).
  - Shader completo de dispersión atmosférica Rayleigh (`US-002`).
  - Sombras de horizonte LOLA (`US-010`).

##### Entregables
- `src/GodotGame/Scenes/SingleViewportReverseZSpike.tscn`
- `src/GodotGame/Core/ScaledSpaceCameraRig.cs`
- `src/GodotGame/Shaders/EarthshineSky.gdshader`
- `docs/adr/ADR-008-single-viewport-reverse-z.md` + capturas/métricas RenderDoc

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Intersección visual entre partes lejanas del terreno local (`AGL ~10 km`) y la cáscara *Scaled Space* (`10–50 km`). | Empujar la cáscara *Scaled Space* a `30–60 km` o desactivar el astro escalado cuando `PlanetQuadtreeLOD` domina por debajo de `25 km`, documentando el umbral exacto en `ADR-008`. |
| Imprecisión de sombras direccionales (`DirectionalLight3D`) si `shadow_max_distance` intenta cubrir kilómetros de *Scaled Space*. | Limitar `DirectionalLight3D` CSM a `<= 500 m` alrededor de la nave local (`Layer 1`) y excluir de *Shadow Casting* los astros escalados (`Layer 2`), delegando sus sombras a shaders analíticos/Horizon-Map. |

##### Criterios de Aceptación
- [ ] Prototipo funcional demuestra nave local 1:1 (`0,1–50 m`) y Tierra/Luna en *Scaled Space* (`10–50 km`) visibles simultáneamente en un único Viewport Forward+ con `0` Z-fighting observable en LEO y tránsito lunar.
- [ ] La panza de la nave orientada hacia el planeta iluminado recibe *Earthshine* hemisférico realista sin artefactos de *Bloom/Tonemap* sobre transparencias.
- [ ] Captura RenderDoc a 1080p en RTX 3050 cuantifica VRAM de render targets y coste de GPU, demostrando ahorro frente a Dual-Viewport y respetando holgadamente el techo de `4,5 GB` VRAM.
- [ ] `docs/adr/ADR-008-single-viewport-reverse-z.md` congela el diseño y la interfaz `IScaledSpaceProjection` para `TECH-008` y `US-002`.

##### Verificación QA
Auditoría de `ADR-008`, inspección de capturas RenderDoc y prueba visual de cámara orbital durante `QA-002`.

##### Referencias
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 2.2 #7: Viewport Único con Reverse-Z primero y Sección 5.3 #4: RenderDoc)`
- `Simulador Espacial Realista en Godot.md (Sección 'El muro de la precisión flotante y Espacio Escalado')`
- `docs/adr/ADR-005`

---

<a id="tech-008"></a>
#### [TECH-008] Implementar PlanetQuadtreeLOD (Cube-Sphere con pool ~300 MeshInstance3D/StaticBody3D para Tierra y Luna)

| Campo | Valor |
| :--- | :--- |
| **ID** | `TECH-008` |
| **Tipo** | Technical Issue |
| **Épica** | EP-02 — Simulación Orbital y Vuelo Completo Tierra–Luna Procedural |
| **Feature** | FEAT-04 — Planetas Esféricos Cube-Sphere, Reverse-Z y Atmósfera Rayleigh |
| **Milestone / Sprint** | `M1A` / Sprint 1 |
| **Prioridad / Estado** | `P0` / `Backlog` |
| **Estimación / SP** | `32 h` / `8 SP` |
| **Dependencias** | `SPIKE-002` |
| **Labels** | `P0-critico`, `tipo:tech-issue`, `fase-1a`, `area:terreno-lola`, `area:godot` |

##### Contexto de Negocio y Técnico
Los plugins de terreno plano (Terrain3D) no funcionan en esferas completas, `Zylann/godot_voxel` exige compilación C++ custom incompatible con nuestro flujo C# puro, y `HeightMapShape3D` cizalla 35–45° en las esquinas de un cubo esferificado. Además, usar RIDs crudos de `RenderingServer` en Fase 1A elimina el inspector y *Visible Collision Shapes* para apenas 200–350 chunks visibles. `TECH-008` implementa el motor de terreno esférico `PlanetQuadtreeLOD` de `FEAT-04` con un pool reciclable de ~300 nodos y paridad matemática exacta CPU/GPU para Tierra y Luna procedurales.

##### Especificación Detallada
Implementar en `src/GodotGame/Planet/` y `src/SimCore/Terrain/` el sistema de terreno esférico **Cube-Sphere Quadtree LOD** sin `RenderingServer` crudo ni `godot_voxel`, soportando radio configurable (`1:5` y `1:1`) para Tierra (`1.274,2 km`) y Luna (`347,5 km`).

### 1. Proyección Cube-Sphere uniforme (`CubeSphereMath.cs` en `SimCore`)
- Las 6 caras del cubo unitario $(u, v) \in [-1, 1]^2$ se proyectan sobre la esfera unitaria mediante la fórmula esferificada analítica:
  $$x' = x\sqrt{1 - \frac{y^2}{2} - \frac{z^2}{2} + \frac{y^2 z^2}{3}}$$
  (y permutaciones análogas para $y', z'$), logrando celdas casi uniformes sin singularidad polar.
- Función determinista `IPlanetHeightProvider.SampleElevationMeters(Vector3D unitSphereDir)` implementada idénticamente en C# (`SimCore`) para colisiones/altímetro y replicada con exactitud (o muestreada vía textura/vértices generados por CPU en `ArrayMesh` de `32×32` quads) para garantizar **paridad CPU/GPU `<= 0,15 m`**.

### 2. Quadtree LOD, Culling y Pool de ~300 nodos (`PlanetQuadtreeLOD.cs`)
- **Pool preasignado:** `ObjectPool` de `350` slots reciclables (`MeshInstance3D` + contenedor `StaticBody3D` opcional activado solo en `TECH-009`), evitando instanciación/destrucción de nodos en vuelo (`0` leaks).
- **Criterio de subdivisión:** relación tamaño angular/distancia a cámara (screen-space error o factor $d < 2{,}2 \cdot L_{\text{chunk}}$) hasta profundidad máxima (p. ej. nivel `12–14` → resolución de `~5–10 m/vértice` en superficie).
- **Culling dual:** descartar nodos por frustum de cámara y por **culling de horizonte esférico** (ángulo al cono tangente del planeta), manteniendo entre **200 y 350 chunks activos** simultáneamente.
- **Skirts visuales anti-grietas:** faldones perimetrales desplazados radialmente hacia adentro en la malla visual para ocultar T-junctions entre niveles LOD adyacentes; **etiquetados/separados explícitamente** de la malla base para que `TECH-009` jamás los incluya en `ConcavePolygonShape3D`.
- **Rebase Krakensbane:** cada chunk almacena su ancla en `Vector3D` (64-bit relativo al centro del planeta) y genera vértices locales en `float32` relativos al centro del chunk, erradicando *jitter* superficial.

##### Plan de Implementación
1. Implementar `src/SimCore/Terrain/CubeSphereMath.cs` (proyección esferificada directa e inversa, coordenadas locales de cara) y `ProceduralHeightProvider.cs` (fBM/cráteres deterministas para Tierra y Luna) con tests unitarios en `SimCore.Tests`.
2. Implementar `src/GodotGame/Planet/ChunkMeshBuilder.cs` generando `ArrayMesh` (`32×32` quads) con vértices centrados en el origen local del chunk, normales analíticas y faldones (*skirts*) visuales separados.
3. Implementar `src/GodotGame/Planet/PlanetChunkPool.cs` (~350 `MeshInstance3D` reciclables, sin asignaciones por frame en reposo) y `PlanetQuadtreeLOD.cs` con subdivisión jerárquica, culling por frustum y culling por horizonte esférico.
4. Integrar `PlanetQuadtreeLOD` con `KrakensbaneManager` y `ScaledSpaceCameraRig` (`SPIKE-002`) para lograr transición continua órbita alta → superficie en Tierra (`1.274,2 km`) y Luna (`347,5 km`).
5. Agregar modo debug overlay mostrando conteo de chunks activos, profundidad LOD y diferencia `|elevación_CPU - elevación_malla|` en las 6 caras y 8 esquinas del cubo.

##### Alcance
- **Qué entra (In Scope):**
  - Proyección *Cube-Sphere* uniforme en `SimCore` y proveedor de altura procedural determinista para Tierra y Luna.
  - Quadtree LOD con culling por frustum/horizonte y pool reciclable de ~300–350 `MeshInstance3D`.
  - Skirts visuales anti-grietas estrictamente desacoplados de la geometría de colisión.
  - Integración con *Krakensbane* (vértices chunk-local en `float32` desde centro `Vector3D` 64-bit).
- **Qué queda fuera (Out of Scope):**
  - Generación de colisionadores `ConcavePolygonShape3D` en `ThreadPool` (cubierto en `TECH-009`).
  - Ingesta de DEM real NASA LRO LOLA y *Horizon-Map* (Fase 1B `TECH-014`..`TECH-016`).
  - Migración a `RenderingServer` crudo (solo si un profiler futuro demostrara cuello de botella).

##### Entregables
- `src/SimCore/Terrain/CubeSphereMath.cs`, `IPlanetHeightProvider.cs`, `ProceduralHeightProvider.cs`
- `src/SimCore.Tests/CubeSphereTerrainTests.cs`
- `src/GodotGame/Planet/PlanetChunkPool.cs`, `ChunkMeshBuilder.cs`, `PlanetQuadtreeLOD.cs`
- Escena de prueba `src/GodotGame/Scenes/ProceduralEarthMoonTest.tscn`

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Jitter de vértices cerca de la superficie al construir mallas en coordenadas centradas en el planeta (`1.274 km` en `float32`). | Restar siempre el centro 64-bit del chunk en `double` antes de castear vértices a `Vector3` (`float32`), posicionando el `MeshInstance3D` relativo al origen flotante *Krakensbane*. |
| Tirones de frame al generar decenas de mallas nuevas en un solo frame durante descensos rápidos. | Generar buffers de vértices en `ThreadPool` y limitar el commit de `ArrayMesh` al hilo principal a un presupuesto acotado (ej. `2–4` chunks/frame). |

##### Criterios de Aceptación
- [ ] Tierra y Luna procedurales mantienen entre `200` y `350` chunks activos simultáneamente en cualquier altitud (órbita alta hasta `10 m` AGL) gracias al culling por frustum y horizonte.
- [ ] Muestreo automatizado en 1.000 puntos distribuidos sobre las 6 caras y las 8 esquinas del cubo confirma diferencia `|altura_CPU - altura_malla| <= 0,15 m`.
- [ ] Descenso continuo desde `200 km` hasta `0 m` AGL en ambas esferas presenta `0` grietas visibles entre niveles LOD, `0` jitter de vértices y `0` fugas de nodos en el pool.
- [ ] Todos los *skirts* visuales están aislados de la topología base para que `TECH-009` pueda extraer la grilla limpia sin *skirts*.

##### Verificación QA
Tests `xUnit` en `CubeSphereTerrainTests` + sobrevuelo de las 6 caras y 8 esquinas y descenso continuo en `QA-002`.

##### Referencias
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 2.2 #2 y #7: Cube-Sphere Quadtree y Pool ~300 nodos)`
- `Simulador Espacial Realista en Godot.md (Sección 'Terreno planetario esférico')`
- `docs/adr/ADR-005 y docs/adr/ADR-008`

---

<a id="tech-009"></a>
#### [TECH-009] Generar colisionadores ConcavePolygonShape3D (< 3 km AGL, ThreadPool, 1/frame, sin skirts)

| Campo | Valor |
| :--- | :--- |
| **ID** | `TECH-009` |
| **Tipo** | Technical Issue |
| **Épica** | EP-02 — Simulación Orbital y Vuelo Completo Tierra–Luna Procedural |
| **Feature** | FEAT-04 — Planetas Esféricos Cube-Sphere, Reverse-Z y Atmósfera Rayleigh |
| **Milestone / Sprint** | `M1A` / Sprint 1 |
| **Prioridad / Estado** | `P0` / `Backlog` |
| **Estimación / SP** | `26 h` / `8 SP` |
| **Dependencias** | `TECH-008` |
| **Labels** | `P0-critico`, `tipo:tech-issue`, `fase-1a`, `area:terreno-lola`, `area:fisica-jolt` |

##### Contexto de Negocio y Técnico
`HeightMapShape3D` cizalla hasta 45° en las esquinas de un *Cube-Sphere*, por lo que el terreno esférico exige colisionadores de malla `ConcavePolygonShape3D`. Sin embargo, asignar `ConcavePolygonShape3D.Data` en Jolt Physics construye sincrónicamente un árbol **BVH**, causando tirones de `20–80 ms` si se subdividen varios chunks en un mismo frame de descenso. Además, incluir los *skirts* visuales anti-grietas dentro del colisionador crea paredes verticales invisibles que destruyen naves y rovers. `TECH-009` resuelve ambos problemas en `FEAT-04`.

##### Especificación Detallada
Implementar el subsistema asíncrono y amortizado de colisiones planetarias en `src/GodotGame/Planet/TerrainColliderStreamer.cs` acoplado a `PlanetQuadtreeLOD` (`TECH-008`) y `Jolt Physics`.

### Reglas técnicas estrictas (ADR-005)
1. **Activación acotada por proximidad (`AGL < 3.000 m`):** generar y mantener colisionadores `ConcavePolygonShape3D` **únicamente para las 4–9 hojas del quadtree situadas directamente debajo de la nave activa** (o radio `< 3 km` alrededor de cualquier cuerpo en `Jolt Local`). Por encima de `3 km` AGL, los `StaticBody3D` del pool permanecen desactivados/sin shape.
2. **Resolución de malla acotada:** cada hoja de colisión usa `32×32` quads (`2.048` triángulos; techo absoluto `64×64` = `8.192` triángulos) — lo bastante densa para alunizaje preciso y lo bastante liviana para construir su BVH en **`< 4 ms`** en Ryzen 5 5500.
3. **Cero *skirts* en colisión:** extraer el array `Vector3[]` de triángulos exclusivamente de la superficie principal del chunk, excluyendo al 100 % los faldones perimetrales visuales.
4. **Pipeline `ThreadPool` + amortización `1 shape / tick físico`:**
   - Los arrays de triángulos se calculan en segundo plano (`Task.Run` / `ThreadPool` con `CancellationToken` ligado a `_ExitTree()`).
   - Una cola priorizada por distancia a la nave sube **máximo 1 `ConcavePolygonShape3D` por `_PhysicsProcess`** (`60 Hz`), asignando `BackfaceCollision = false` y `Scale = Vector3.One` (`1,1,1`) en el `CollisionShape3D`.
5. **Sincronización con *Krakensbane*:** los `StaticBody3D` del terreno se reubican atómicamente en cada rebase sin reconstruir su BVH interno.

##### Plan de Implementación
1. Implementar `TerrainColliderJob` en `src/GodotGame/Planet/` generando el `Vector3[]` de triángulos sin *skirts* (`32×32` quads) en hilo `ThreadPool` con soporte de cancelación limpia en `_ExitTree()`.
2. Implementar `TerrainColliderStreamer.cs` con cola priorizada por distancia horizontal a la nave, umbral de activación `AGL < 3.000 m` (máx. `9` hojas activas simultáneas) y presupuesto estricto de `1` asignación `ConcavePolygonShape3D.SetFaces(...)` por `_PhysicsProcess`.
3. Integrar reciclaje de `StaticBody3D`/`CollisionShape3D` dentro de `PlanetChunkPool` asegurando `Scale == (1,1,1)` y reubicación atómica en rebases *Krakensbane* sin reconstruir BVH.
4. Instrumentar temporizador `Stopwatch` alrededor de `SetFaces()` registrando pico BVH en milisegundos y probar un descenso vertical/oblicuo a `700 m/s` con *Debug → Visible Collision Shapes* activo.

##### Alcance
- **Qué entra (In Scope):**
  - `TerrainColliderStreamer` generando `ConcavePolygonShape3D` solo para las 4–9 hojas bajo la nave (`AGL < 3 km`).
  - Ensamblaje de triángulos en `ThreadPool` (sin *skirts*) y aplicación amortizada a `<= 1` shape por tick físico.
  - Instrumentación de tiempo de construcción BVH y cancelación segura en `_ExitTree()`.
- **Qué queda fuera (Out of Scope):**
  - Uso de `HeightMapShape3D` o `godot_voxel` (prohibidos en `ADR-005`).
  - Colisiones sobre parche polar LRO LOLA (integrado en `TECH-016` reutilizando este mismo streamer).
  - Deformación de terreno para excavación lunar (Capítulo 2 `EPIC-011`).

##### Entregables
- `src/GodotGame/Planet/TerrainColliderStreamer.cs`
- `src/GodotGame/Planet/TerrainColliderJob.cs`
- Integración verificada en `PlanetQuadtreeLOD.cs` + métrica de pico BVH en overlay debug

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| La nave desciende tan rápido (`700 m/s`) que alcanza la superficie antes de que la cola de `1/frame` suba el chunk justo bajo sus patas. | Priorizar la cola por distancia a la proyección del vector velocidad sobre la superficie y activar precarga desde `3.000 m` AGL (`> 4 s` de margen = `240+` ticks físicos para 9 hojas). |
| Fuga de tareas en `ThreadPool` al cerrar o recargar escena en el editor de Godot 4. | Vincular un `CancellationTokenSource` a `_ExitTree()` cancelando y descartando cualquier resultado pendiente antes de liberar el árbol. |

##### Criterios de Aceptación
- [ ] Con *Debug → Visible Collision Shapes* activo en Godot 4.7.2, se verifica visualmente `0` paredes verticales de *skirts* en las juntas entre chunks y `<= 9` hojas con colisionador activo bajo `3 km` AGL (`0` por encima de `3 km`).
- [ ] La construcción del array de triángulos ocurre en `ThreadPool` y el hilo físico aplica estrictamente `<= 1` `ConcavePolygonShape3D` por `_PhysicsProcess`.
- [ ] Un descenso controlado a `700 m/s` desde `5 km` hasta el impacto/aterrizaje registra picos de construcción BVH `< 4,0 ms` sin micro-congelamientos perceptibles y `0` *tunneling* contra la superficie.
- [ ] Todos los colisionadores operan en escala `(1,1,1)` con `0` warnings de Jolt y sin fugas de tareas al cerrar escena.

##### Verificación QA
Inspección con *Visible Collision Shapes*, telemetría de picos BVH `< 4 ms` en descenso a `700 m/s` y auditoría de consola durante `QA-002`.

##### Referencias
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 2.2 #2: BVH stutter en Jolt y solución ConcavePolygonShape3D)`
- `docs/adr/ADR-005`

---

<a id="us-002"></a>
#### [US-002] Ver la atmósfera terrestre con dispersión Rayleigh continua desde plataforma hasta órbita

| Campo | Valor |
| :--- | :--- |
| **ID** | `US-002` |
| **Tipo** | User Story |
| **Épica** | EP-02 — Simulación Orbital y Vuelo Completo Tierra–Luna Procedural |
| **Feature** | FEAT-04 — Planetas Esféricos Cube-Sphere, Reverse-Z y Atmósfera Rayleigh |
| **Milestone / Sprint** | `M1A` / Sprint 1 |
| **Prioridad / Estado** | `P1` / `Backlog` |
| **Estimación / SP** | `20 h` / `5 SP` |
| **Dependencias** | `SPIKE-002`, `TECH-008` |
| **Labels** | `P1-alto`, `tipo:user-story`, `fase-1a`, `area:shaders-vfx` |

##### Contexto de Negocio y Técnico
Una atmósfera terrestre verosímil que transiciona sin cortes del cielo azul en la plataforma al atardecer dorado y finalmente a un halo fino en el limbo orbital provee al jugador una referencia intuitiva de altitud y refuerza la identidad visual del simulador. Sin embargo, debe calibrarse a la altura atmosférica comprimida `1:5` (`~66–75 km`) y operar dentro del presupuesto estricto de la RTX 3050 (`< 2,0 ms` a 1080p) dentro del Viewport Único Reverse-Z validado en `SPIKE-002`.

##### Historia de Usuario
- **Como** jugador del simulador espacial
- **Quiero** ver una atmósfera terrestre realista y continua desde el despegue hasta la órbita
- **Para** tenga una referencia visual natural de altitud y una inmersión espacial convincente sin penalizar el rendimiento

##### Especificación Detallada
Implementar el shader espacial de dispersión atmosférica Rayleigh/Mie en `src/GodotGame/Shaders/RayleighAtmosphere.gdshader` y su controlador C# `AtmosphereVisualController.cs` sincronizado con `SimRulesConfig` y la dirección solar.

### Flujo visual del usuario y estados
1. **En plataforma (0 m AGL):** una única esfera envolvente de radio $R_{\text{atm}} = R_T + H_{\text{atm,1:5}}$ renderizada por **caras traseras** (`cull_front`, `depth_test_disabled` + reconstrucción de profundidad Reverse-Z vía `DEPTH_TEXTURE` para oclusión exacta del terreno y el cohete) dibuja la bóveda celeste azul ($\beta_R \propto \lambda^{-4}$, azul dispersado `~5,5×` más que rojo) y atardeceres cálidos según el ángulo solar.
2. **Durante el ascenso (0 → 75 km en 1:5):** a medida que la cámara gana altitud, el *ray-marching* evalúa la profundidad óptica a lo largo del rayo cámara–superficie/espacio; el cielo se oscurece progresivamente revelando el espacio profundo sin cambiar de material ni producir *popping*.
3. **Desde órbita (100–500 km en 1:5):** la misma malla por caras traseras dibuja el halo luminoso fino del limbo atmosférico y la dispersión frontal Mie cerca del disco solar, sin Z-fighting contra el terreno Cube-Sphere ni el Scaled Space.

### Presupuesto técnico y optimización RTX 3050
- Número de pasos de *ray-marching* acotado (`8–12` muestras primarias + `4` muestras de profundidad óptica hacia el Sol o LUT precalculada `64×64`), costo objetivo **`< 2,0 ms`** a 1080p en NVIDIA RTX 3050.
- Parámetros físicos (`planet_radius`, `atmosphere_radius`, `scale_height_rayleigh`, `scale_height_mie`, `sun_dir`) actualizados desde C# al cambiar preset `1:5` vs `1:1`.

##### Plan de Implementación
1. Crear `src/GodotGame/Shaders/RayleighAtmosphere.gdshader` con intersección rayo-esfera analítica, lectura de `DEPTH_TEXTURE` compatible con Reverse-Z de Godot 4.7.2, dispersión Rayleigh ($\lambda^{-4}$) y fase Mie de Henyey-Greenstein.
2. Crear `src/GodotGame/Planet/AtmosphereVisualController.cs` que enlaza los uniformes del shader con `SimRulesConfig` (`R_T = 1.274,2 km`, $H_{\text{atm}} \approx 66\text{–}75\text{ km}$ en `1:5`), posición 64-bit del planeta relativa a cámara y vector solar.
3. Integrar la malla atmosférica (`cull_front`) sobre la Tierra procedural de `TECH-008` verificando ausencia de recorte de plano cercano al estar dentro de la esfera.
4. Perfilar el pase completo en **RenderDoc** a 1080p sobre RTX 3050 ajustando muestras/LUT hasta garantizar `< 2,0 ms` por frame y probar el recorrido visual `0 → 150 km` tanto de día como al atardecer.

##### Alcance
- **Qué entra (In Scope):**
  - Shader `RayleighAtmosphere.gdshader` sobre esfera de caras traseras compatible con Reverse-Z.
  - Controlador C# `AtmosphereVisualController.cs` sincronizado con `SimRulesConfig` (1:5 y 1:1) y dirección solar.
  - Transición continua plataforma → ascenso → limbo orbital con dispersión Rayleigh + Mie.
- **Qué queda fuera (Out of Scope):**
  - Nubes volumétricas 3D o clima dinámico.
  - Atmósfera lunar (la Luna es vacío total).
  - Efecto de plasma de reentrada (cubierto en `US-018`).

##### Entregables
- `src/GodotGame/Shaders/RayleighAtmosphere.gdshader`
- `src/GodotGame/Planet/AtmosphereVisualController.cs`
- Captura RenderDoc verificando coste `< 2,0 ms` a 1080p en RTX 3050

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Lectura incorrecta de `DEPTH_TEXTURE` bajo Reverse-Z (en Godot 4.3+ el plano lejano es `0.0` y el cercano `1.0`), haciendo desaparecer la atmósfera o invirtiendo la oclusión. | Reconstruir la posición de vista usando `INV_PROJECTION_MATRIX` y comprobar explícitamente `depth > 0.0` (Reverse-Z) para distinguir superficie de fondo espacial. |
| Coste GPU excesivo (`> 3 ms`) en 1080p al usar demasiadas muestras anidadas de ray-marching. | Limitar a `8–10` muestras primarias + aproximación analítica/LUT de profundidad óptica y auditar en RenderDoc dentro de `QA-002`. |

##### Criterios de Aceptación
- [ ] Dado el vehículo posado en la plataforma terrestre a `0 m` AGL, Cuando el jugador gira la cámara hacia el cielo y el horizonte al mediodía y al atardecer, Entonces visualiza una bóveda celeste con dispersión Rayleigh/Mie continua sin recortes de plano cercano ni costuras.
- [ ] Dado el vehículo ascendiendo de `0 km` a `150 km` en escala `1:5`, Cuando cruza la altura atmosférica calibrada (`~66–75 km`), Entonces el cielo se oscurece progresivamente hasta revelar un halo fino en el limbo orbital sin cambios de material ni Z-fighting.
- [ ] Dado una montaña o el propio cohete frente al horizonte atmosférico, Cuando la cámara orbita alrededor de la nave, Entonces la profundidad Reverse-Z ocluye correctamente la atmósfera sin halos recortados.
- [ ] Dado el shader activo a `1920×1080` en NVIDIA RTX 3050 (6 GB VRAM), Cuando se inspecciona su pase en RenderDoc, Entonces el tiempo de ejecución GPU es estrictamente `< 2,0 ms` por frame.

##### Verificación QA
Recorrido visual `0 → 150 km` (día/atardecer/órbita) y captura de tiempo de pase GPU en RenderDoc durante `QA-002`.

##### Referencias
- `Simulador Espacial Realista en Godot.md (Sección 'Terreno planetario esférico, vóxeles y atmósfera en Godot 4')`
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 2.2 #1 y #7)`
- `docs/adr/ADR-008`

---

<a id="qa-002"></a>
#### [QA-002] QA Sprint 1: Auditoría de terreno esférico, costuras LOD, BVH < 4 ms y presupuesto VRAM en RenderDoc

| Campo | Valor |
| :--- | :--- |
| **ID** | `QA-002` |
| **Tipo** | QA Task |
| **Épica** | EP-02 — Simulación Orbital y Vuelo Completo Tierra–Luna Procedural |
| **Feature** | FEAT-04 — Planetas Esféricos Cube-Sphere, Reverse-Z y Atmósfera Rayleigh |
| **Milestone / Sprint** | `M1A` / Sprint 1 |
| **Prioridad / Estado** | `P0` / `Backlog` |
| **Estimación / SP** | `12 h` / `3 SP` |
| **Dependencias** | `TECH-009`, `US-002` |
| **Labels** | `P0-critico`, `tipo:qa`, `fase-1a`, `area:qa`, `area:terreno-lola` |

##### Contexto de Negocio y Técnico
El Sprint 1 (`FEAT-04`) introduce el mayor riesgo de rendimiento GPU/CPU de toda la Fase 1A: terreno esférico *Cube-Sphere Quadtree*, generación dinámica de árboles BVH en Jolt y shader atmosférico Rayleigh en una RTX 3050 de 6 GB VRAM. `QA-002` audita sistemáticamente costuras, paridad CPU/malla/colisionador, picos BVH y presupuesto VRAM antes de avanzar a aerodinámica y control de vuelo en Sprint 2.

##### Especificación Detallada
Ejecutar la auditoría formal de Sprint 1 sobre Tierra y Luna procedurales, `TerrainColliderStreamer`, Viewport Único Reverse-Z (`ADR-008`) y shader Rayleigh.

### Matriz de Casos de Prueba (`QA-002`)
| ID | Área | Escenario / Entrada | Herramienta | Umbral / Resultado Esperado |
| :--- | :--- | :--- | :--- | :--- |
| **TC-01** | Reverse-Z + Earthshine | Órbita LEO (`120 km` 1:5) y vista Tierra+Luna simultánea con nave 1:1 | Godot 4.7.2 + RenderDoc | `0` Z-fighting, panza iluminada por *Earthshine*, `ADR-008` verificado |
| **TC-02** | Cube-Sphere LOD | Sobrevuelo de las 6 caras y las 8 esquinas del cubo de Tierra y Luna (`0→200 km`) | Overlay debug + `CubeSphereTerrainTests` | `200–350` chunks activos, `0` grietas visibles, `|CPU - malla| <= 0,15 m` |
| **TC-03** | Colisiones sin skirts | Vuelo rasante a `50 m` AGL cruzando juntas entre 4 chunks con *Visible Collision Shapes* | Godot 4.7.2 Debug | `0` paredes verticales de *skirts*, `<= 9` hojas activas `< 3 km`, `0` warnings Jolt |
| **TC-04** | Picos BVH | Descenso de estrés a `700 m/s` desde `5 km` AGL hasta aterrizaje/impacto | `Stopwatch` + Godot Profiler | Pico BVH `< 4,0 ms`, `<= 1` shape/tick físico, `0` tunneling superficial |
| **TC-05** | Rayleigh + VRAM | Vuelo `0→150 km` (día/atardecer/órbita) a `1920×1080` en RTX 3050 | RenderDoc + Task Manager | Pase Rayleigh `< 2,0 ms`, VRAM escena `< 3,5 GB`, `>= 60 FPS` |
| **TC-06** | Regresión Sprint 0 | Ejecución completa de `SimCore.Tests` + `VerticalSlice2Stage.tscn` | `dotnet test` + Godot | 100 % verde `< 1 s`, `0` regresiones |

### Plantilla de Evidencia QA (`docs/qa/QA-002_report.md`)
- Commit hash, tabla Pass/Fail `TC-01`..`TC-06`, captura RenderDoc (VRAM + pase Rayleigh), log de picos BVH en descenso `700 m/s`, captura *Visible Collision Shapes* y listado de bugs (`0` `P0`/`P1`).

##### Plan de Implementación
1. Ejecutar regresión completa `dotnet test` (`TC-06`) asegurando 0 regresiones sobre `SimCore`.
2. Ejecutar `TC-01` y `TC-05` con RenderDoc adjunto a `Godot_v4.7.2-stable_mono_win64.exe` en RTX 3050 a 1080p, extrayendo VRAM total y coste en ms del pase Rayleigh.
3. Ejecutar `TC-02` recorriendo las 6 caras y 8 esquinas del cubo esferificado de Tierra y Luna registrando conteo de chunks y error máximo `|CPU - malla|`.
4. Ejecutar `TC-03` y `TC-04` con *Visible Collision Shapes* activo y descenso de estrés a `700 m/s`, exportando el log de tiempos BVH.
5. Consolidar evidencias, abrir bugs si existen, re-testear fixes y publicar `docs/qa/QA-002_report.md`.

##### Alcance
- **Qué entra (In Scope):**
  - Auditoría técnica y visual de `SPIKE-002`, `TECH-008`, `TECH-009` y `US-002`.
  - Mediciones reales en RenderDoc sobre RTX 3050 (VRAM y tiempo de shader).
  - Reporte `docs/qa/QA-002_report.md` y regresión de Sprint 0.
- **Qué queda fuera (Out of Scope):**
  - Pruebas de terreno real LRO LOLA (`QA-006`).
  - Pruebas de aerodinámica 360° o reentrada térmica (`QA-003`).

##### Entregables
- `docs/qa/QA-002_report.md` con matriz `TC-01`..`TC-06` completa
- Evidencias de captura RenderDoc (VRAM `< 3,5 GB` y Rayleigh `< 2,0 ms`)
- Log de tiempos BVH en descenso `700 m/s` y verificación *Visible Collision Shapes*

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Medir VRAM únicamente con el monitor interno de Godot sin contemplar buffers de swapchain/Vulkan reales. | Cruzar siempre la captura de RenderDoc con el contador de VRAM dedicada del proceso en el Administrador de Tareas / NVIDIA. |
| No probar las 8 esquinas del cubo esferificado donde la distorsión geométrica es máxima. | Incluir teletransporte de prueba a las 8 coordenadas `normalize(±1, ±1, ±1)` en `TC-02`. |

##### Criterios de Aceptación
- [ ] Recorrido sistemático de las 6 caras y 8 esquinas del cubo esferificado confirma `0` grietas visuales, `200–350` chunks activos y error `|altura_CPU - malla/colisión| <= 0,15 m`.
- [ ] Descenso de estrés a `700 m/s` registra picos BVH `< 4,0 ms` (`<= 1` shape/tick) y `0` paredes verticales de *skirts* visibles en *Visible Collision Shapes*.
- [ ] Captura RenderDoc a 1080p en RTX 3050 verifica VRAM total de escena `< 3,5 GB` y pase de shader Rayleigh `< 2,0 ms` sosteniendo `>= 60 FPS`.
- [ ] Reporte `docs/qa/QA-002_report.md` completado con `TC-01`..`TC-06` en verde y `0` defectos `P0`/`P1` abiertos.

##### Verificación QA
Auto-verificado con evidencias adjuntas en `docs/qa/QA-002_report.md` (RenderDoc, log BVH, `dotnet test`).

##### Referencias
- `docs/backlog/DOR_Y_DOD.md (Sección 5: Nivel 2 y Nivel 3 de QA)`
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 2.2 #2 y #7)`

---

<a id="tech-010"></a>
#### [TECH-010] Implementar AeroPropEngine: arrastre transónico, Max-Q, Barrowman + crossflow 360° + newtoniana

| Campo | Valor |
| :--- | :--- |
| **ID** | `TECH-010` |
| **Tipo** | Technical Issue |
| **Épica** | EP-02 — Simulación Orbital y Vuelo Completo Tierra–Luna Procedural |
| **Feature** | FEAT-05 — Aerodinámica 360°, Oclusión Térmica, FSM de 2 Modos y Control de Actitud |
| **Milestone / Sprint** | `M1A` / Sprint 2 |
| **Prioridad / Estado** | `P0` / `Backlog` |
| **Estimación / SP** | `28 h` / `8 SP` |
| **Dependencias** | `TECH-005` |
| **Labels** | `P0-critico`, `tipo:tech-issue`, `fase-1a`, `area:simcore` |

##### Contexto de Negocio y Técnico
Las ecuaciones clásicas de Barrowman funcionan únicamente para cohetes axialmente simétricos nariz-adelante ($\alpha < 10^\circ\text{–}15^\circ$). Sin embargo, toda cápsula lunar reentra **de espaldas con el escudo térmico hacia adelante** ($\alpha \approx 160^\circ\text{–}180^\circ$), y un cohete volcado cruza $\alpha = 90^\circ$. Además, el ascenso real experimenta el pico de arrastre de onda transónico ($M \in [0{,}8; 1{,}2]$) y el pico de carga estructural **Max-Q** (`30–40 kPa` en 1:1). `TECH-010` implementa `AeroPropEngine` en `SimCore` (`FEAT-05`) resolviendo la aerodinámica completa de 360° sin singularidades.

##### Especificación Detallada
Implementar en `src/SimCore/Aero/` el motor aerodinámico por piezas (`AeroPropEngine.cs`) operando en 64 bits con cero asignaciones en heap y soporte completo para estabilidad de ascenso y reentrada escudo-adelante.

### 1. Arrastre transónico y Max-Q (`TransonicDragModel.cs`)
- Presión dinámica exacta: $q = \frac{1}{2}\rho v_{\text{air}}^2$ (usando velocidad relativa al aire rotante de la Tierra, $\mathbf{v}_{\text{air}} = \mathbf{v} - \boldsymbol{\omega}_{\text{planet}} \times \mathbf{r}$).
- Curva $C_D(M)$ diferenciada por geometría (ojiva/cofia, cilindro, cápsula roma, aletas) con incremento transónico pronunciado en $M \in [0{,}8; 1{,}2]$ (pico en $M \approx 1{,}05$) y descenso asintótico supersónico/hipersónico.
- Evaluación de carga estructural lateral $q \cdot |\sin\alpha|$ disparando alerta/fallo estructural por flexión en Max-Q si el jugador desvía bruscamente el ángulo de ataque.

### 2. Estabilidad Barrowman + interpolación Crossflow 360° + Newtoniana hipersónica
- **Régimen de ascenso nariz-adelante ($|\alpha| \le 15^\circ$, $M < 3$):** ecuaciones de Barrowman por pieza (cofias $C_{N\alpha} = 2$, transiciones cónicas $C_{N\alpha} = 2[(d_2/d_1)^2 - 1]$, aletas con factor de interferencia cuerpo-aleta) para calcular el **Centro de Presión (CP)** y la fuerza normal $F_N = q A_{\text{ref}} C_{N\alpha} \sin\alpha$. Un cohete es pasivamente estable solo si $x_{\text{CP}}$ queda detrás de $x_{\text{CG}}$ (margen estático recomendado `>= 1` calibre).
- **Régimen de alto ángulo de ataque ($15^\circ < |\alpha| < 160^\circ$):** mezcla suave ($C^1$) hacia arrastre de flujo cruzado (*crossflow* cilíndrico proporcional a $\sin^2\alpha$) para evitar fuerzas infinitas o saltos al volcar.
- **Régimen hipersónico / reentrada escudo-adelante ($M \ge 3$ o $|\alpha| \ge 150^\circ$):** modelo de **presión hipersónica newtoniana modificada** ($C_p = C_{p,\max} \sin^2\theta$ sobre paneles/superficie de la cápsula roma con CoM desplazado hacia el escudo) generando par restaurador pasivo que estabiliza la cápsula en $\alpha \approx 180^\circ$ (o ángulo de trim leve con CoM excéntrico para sustentación $L/D \approx 0{,}25\text{–}0{,}35$).

### 3. Contrato C# reutilizable por VAB (`US-014`) y vuelo (`US-003`)
- `AeroResult EvaluateVessel(ReadOnlySpan<AeroPartInput> parts, in Vector3D airVelocityBody, in AtmosphereSample atm, in Vector3D comLocal)` devolviendo `ForceBodyN`, `TorqueBodyNm`, `CenterOfPressureLocal`, `DynamicPressurePa`, `Mach`, `AlphaRad` y `MaxQStressRatio`.

##### Plan de Implementación
1. Implementar `TransonicDragModel.cs` con curvas continuas $C_D(M)$ por tipo de pieza y cálculo de presión dinámica $q$ y carga de flexión $q \sin\alpha$.
2. Implementar `BarrowmanCpCalculator.cs` calculando $C_{N\alpha}$ y $x_{\text{CP}}$ por pieza (ojiva, transición, cuerpo, aletas) reutilizable directamente por la calculadora en vivo del VAB (`US-014`).
3. Implementar `AeroPropEngine.cs` integrando Barrowman, mezcla suave *crossflow* 360° y modelo hipersónico newtoniano ($\sin^2\theta$) con bandera `IsOccluded` por pieza lista para `US-003`.
4. Escribir `src/SimCore.Tests/AeroPropEngineTests.cs` verificando: pico transónico en `M=0,8–1,2`, estabilidad pasiva cuando CP está detrás de CG (y vuelco cuando CP adelanta a CG), torque restaurador de cápsula tipo Apollo a $\alpha = 165^\circ$ y $180^\circ$, continuidad en todo $[0^\circ, 360^\circ]$ sin `NaN`, y `0 B` asignados en heap.

##### Alcance
- **Qué entra (In Scope):**
  - Arrastre transónico $C_D(M)$ y cálculo de presión dinámica Max-Q y estrés lateral.
  - Cálculo de CP por Barrowman (ascenso) + mezcla *crossflow* 360° + presión newtoniana hipersónica (reentrada).
  - Interfaz `IsOccluded` por pieza preparada para cofias y escudo térmico.
  - Suite `xUnit` completa con pruebas de estabilidad en todo el rango $0^\circ\text{–}360^\circ$.
- **Qué queda fuera (Out of Scope):**
  - Cálculo geométrico de qué piezas quedan ocluidas por cofias/cono de choque y ablación térmica de TPS (cubiertos en `US-003`).
  - Sustentación de alas de aviones espaciales (fuera del alcance del Capítulo 1).
  - Efectos visuales de condensación transónica o plasma (`US-018`).

##### Entregables
- `src/SimCore/Aero/TransonicDragModel.cs`
- `src/SimCore/Aero/BarrowmanCpCalculator.cs`
- `src/SimCore/Aero/AeroPropEngine.cs`
- `src/SimCore.Tests/AeroPropEngineTests.cs`

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Discontinuidad de torque en la frontera entre Barrowman (`15°`) y *crossflow*/newtoniana provocando oscilaciones en Jolt. | Usar una función de mezcla `smoothstep` $C^1$ sobre $|\alpha|$ y Mach, verificada mediante un test de barrido angular cada `1°` de `0°` a `180°` exigiendo ausencia de saltos bruscos. |
| Cápsula de reentrada inestable que se da vuelta nariz-adelante por ubicar mal el CoM relativo al centro aerodinámico newtoniano. | Validar con test unitario dedicado una geometría de cápsula cónica tipo Apollo (CoM desplazado hacia el escudo base) confirmando signo restaurador del torque en $\alpha \in [155^\circ, 180^\circ]$. |

##### Criterios de Aceptación
- [ ] `AeroPropEngineTests` verifica que $C_D(M)$ alcanza un pico claro en $M \in [0{,}8; 1{,}2]$ y que $q = \frac{1}{2}\rho v_{\text{air}}^2$ coincide exactamente con la fórmula analítica.
- [ ] Un cohete de prueba con margen estático `>= 1` calibre (CP detrás de CG) genera torque restaurador en $\alpha = 5^\circ$, mientras que al mover las aletas/CP delante del CG genera torque desestabilizador de vuelco.
- [ ] Una cápsula tipo Apollo en régimen hipersónico ($M > 5$) orientada escudo-adelante a $\alpha = 165^\circ$ y $175^\circ$ produce torque restaurador hacia $\alpha = 180^\circ$ sin singularidades en todo $[0^\circ, 360^\circ]$.
- [ ] `EvaluateVessel` ejecuta con `0 B` asignados en heap en un bucle de `50.000` llamadas.

##### Verificación QA
Ejecución de `dotnet test --filter AeroPropEngineTests` y pruebas de vuelo atmosférico/reentrada durante `QA-003`.

##### Referencias
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 2.2 #5: Barrowman se rompe en reentrada y solución 360°/Newton)`
- `Simulador Espacial Realista en Godot.md (Sección 'Atmósfera estándar, arrastre transónico, Max-Q y estabilidad de Barrowman')`

---

<a id="us-003"></a>
#### [US-003] Proteger cargas con cofias y reentrar con escudo térmico ablativo bajo calor Sutton-Graves

| Campo | Valor |
| :--- | :--- |
| **ID** | `US-003` |
| **Tipo** | User Story |
| **Épica** | EP-02 — Simulación Orbital y Vuelo Completo Tierra–Luna Procedural |
| **Feature** | FEAT-05 — Aerodinámica 360°, Oclusión Térmica, FSM de 2 Modos y Control de Actitud |
| **Milestone / Sprint** | `M1A` / Sprint 2 |
| **Prioridad / Estado** | `P0` / `Backlog` |
| **Estimación / SP** | `24 h` / `8 SP` |
| **Dependencias** | `TECH-010` |
| **Labels** | `P0-critico`, `tipo:user-story`, `fase-1a`, `area:simcore`, `area:materiales` |

##### Contexto de Negocio y Técnico
En un simulador aeroespacial realista, encerrar una sonda lunar frágil dentro de una cofia aerodinámica durante Max-Q y reentrar detrás de un escudo térmico romo no son adornos cosméticos: sin oclusión aerodinámica/térmica, las piezas protegidas sufren arrastre y calor absurdos, y sin acoplar la ablación a `SuttonGravesScaled` (`× 11,18` en 1:5), el jugador nunca experimentaría la diferencia vital entre losetas `LI-900` (LEO) y ablativos `Avcoat`/`PICA-X` (retorno lunar). `US-003` materializa ambas mecánicas en `FEAT-05`.

##### Historia de Usuario
- **Como** jugador
- **Quiero** proteger mis cargas con cofias en el ascenso y usar escudos térmicos reales al reentrar
- **Para** la aerodinámica y el calentamiento de reentrada recompensen diseños aeroespaciales realistas

##### Especificación Detallada
Implementar en `SimCore` y `GodotGame` el sistema de **oclusión aerodinámica/térmica** (cofias + cono de choque del escudo térmico) y el **modelo térmico/ablativo por pieza** acoplado a `SuttonGravesScaled` (`TECH-005`) y `AeroPropEngine` (`TECH-010`).

### Flujo del usuario y mecánicas
1. **Ascenso con cofia cerrada:** mientras una cofia permanece montada, `AeroOcclusionSolver.cs` determina qué piezas del grafo quedan encerradas dentro de su volumen envolvente y marca `IsOccluded = true` → su arrastre y flujo térmico pasan a `~0`, reduciendo drásticamente el $C_D$ total en Max-Q. Al accionar la eyección de cofia en atmósfera alta (`> 45 km` en 1:5), las 2 valvas se desprenden como `RigidBody3D` independientes y la oclusión se desactiva instantáneamente.
2. **Reentrada detrás del escudo térmico:** cuando la cápsula entra a la atmósfera con el escudo térmico hacia el flujo ($\alpha \approx 160^\circ\text{–}180^\circ$), `AeroOcclusionSolver` proyecta un **cono de choque/estela** detrás del diámetro del escudo térmico ($R_{\text{shield}}$ con semiángulo de estela conservador). Todas las piezas contenidas en el cono reciben factor térmico residual `< 5 %`, mientras el escudo absorbe el 100 % del flujo convectivo+radiativo de `SuttonGravesScaled`.
3. **Ablación y fallo térmico realista:**
   - `LI-900` (radiativo): disipa por radiación $\epsilon\sigma T^4$ hasta `1.760 K` (sobrevive retorno LEO `1:5` calibrado), pero al superar `1.760 K` en retorno lunar falla catastróficamente destruyendo la cápsula.
   - `Avcoat` / `PICA-X` (ablativos): al superar temperatura de pirólisis (`~800 K`), consumen masa de material ablativo proporcional a $\dot{q} / H_{\text{ablation}}$, absorbiendo picos equivalentes a `~350 W/cm²` (`Avcoat`) o `> 1.000 W/cm²` (`PICA-X`) y reduciendo dinámicamente la masa del escudo en `RocketMassSteiner`.
4. **Feedback claro y casos borde:** si el jugador reentra de nariz, en ángulo demasiado empinado (`> -10°` equivalentes, agotando ablativo) o con `LI-900` desde la Luna, el HUD dispara alertas crecientes de temperatura/ablación antes del fallo estructural, registrando la causa exacta (`TPS_OVERHEAT` o `ABLATOR_DEPLETED`).

##### Plan de Implementación
1. Implementar `src/SimCore/Thermal/AeroOcclusionSolver.cs` calculando oclusión por volumen de cofia cerrada y por cono de choque proyectado aguas abajo del escudo térmico según el vector velocidad relativa.
2. Implementar `src/SimCore/Thermal/PartThermalSimulator.cs` integrando temperatura superficial, disipación radiativa, consumo de masa ablativa (`Avcoat`/`PICA-X`) y condición de fallo térmico acoplados a `SuttonGravesScaled`.
3. Conectar `AeroOcclusionSolver` y `PartThermalSimulator` al controlador de vuelo en `GodotGame`, incluyendo eyección física de cofia en 2 valvas y actualización de masa ablativa consumida en `RocketMassSteiner`.
4. Escribir tests `xUnit` en `SimCore.Tests/ThermalOcclusionAndTpsTests.cs` verificando: (a) oclusión de cofia, (b) protección tras cono de choque, (c) supervivencia LEO con `LI-900`, (d) fallo lunar con `LI-900` y (e) supervivencia lunar con `Avcoat`/`PICA-X`.

##### Alcance
- **Qué entra (In Scope):**
  - Oclusión aerodinámica y térmica por cofia cerrada y por cono de choque de escudo térmico.
  - Simulación térmica/ablativa de `LI-900`, `Avcoat` y `PICA-X` acoplada a `SuttonGravesScaled` (`× 11,18` en 1:5).
  - Eyección de cofia en 2 valvas con desactivación inmediata de oclusión.
  - Registro de causa exacta de fallo térmico y tests `xUnit`.
- **Qué queda fuera (Out of Scope):**
  - Editor interactivo de cofias procedurales en VAB (cubierto en `US-013`).
  - Shader visual de plasma de reentrada y textura carbonizada (cubiertos en `TECH-020` y `US-018`).
  - TPS reutilizables avanzados `TUFROC` y `RCC` (Capítulo 2 `EPIC-004`).

##### Entregables
- `src/SimCore/Thermal/AeroOcclusionSolver.cs`
- `src/SimCore/Thermal/PartThermalSimulator.cs`
- `src/SimCore.Tests/ThermalOcclusionAndTpsTests.cs`
- Integración en `VesselPhysicsController` / escena de reentrada en `src/GodotGame/`

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Pieza expuesta sobresaliendo apenas unos centímetros fuera del escudo destruyendo toda la nave sin advertencia clara. | Aplicar margen geométrico limpio al cono de choque, reportar en telemetría qué pieza específica supera el 75 % de su límite térmico y emitir alerta clara. |
| Paso temporal de 60 Hz (`16,7 ms`) inestable al integrar radiación $T^4$ en picos de reentrada. | Usar integración semi-implícita o sub-pasos térmicos acotados (`dt_max = 0,005 s`) garantizando estabilidad sin sobre-oscilación de temperatura. |

##### Criterios de Aceptación
- [ ] Dado un cohete con carga útil encerrada en cofia atravesando Max-Q, Cuando `AeroOcclusionSolver` evalúa el vehículo, Entonces las piezas internas registran arrastre y flujo térmico `~0` hasta que el jugador eyecta la cofia en 2 valvas.
- [ ] Dado una cápsula en trayectoria de retorno lunar `1:5` calibrada orientada escudo-adelante ($\alpha \approx 180^\circ$) con escudo `Avcoat` o `PICA-X`, Cuando atraviesa el pico convectivo escalado (`× 11,18`), Entonces las piezas detrás del cono de choque permanecen protegidas, el ablativo se consume progresivamente y la cápsula sobrevive íntegra.
- [ ] Dado la misma trayectoria de retorno lunar `1:5` equipada con losetas `LI-900` (diseñadas solo para LEO) o entrando de nariz sin protección, Cuando se supera el límite térmico de `1.760 K` o el límite estructural, Entonces el sistema emite alertas crecientes y destruye el vehículo registrando causa `TPS_OVERHEAT`.
- [ ] Dado una cápsula retornando desde LEO (`1:5`) con `LI-900` orientada escudo-adelante, Cuando completa la reentrada, Entonces las losetas disipan el calor por radiación sin superar `1.590–1.760 K` y la nave sobrevive.

##### Verificación QA
Tests `xUnit` en `ThermalOcclusionAndTpsTests` + matriz de 4 escenarios de caja negra en vuelo (cofia, LEO LI-900, lunar LI-900, lunar Avcoat/PICA-X, entrada de nariz) durante `QA-003`.

##### Referencias
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 2.2 #1 y #5: Sutton-Graves S^1.5 y oclusión por cofia/escudo)`
- `Simulador Espacial Realista en Godot.md (Sección 'Sistemas de Protección Térmica para el regreso lunar')`

---

<a id="tech-011"></a>
#### [TECH-011] Implementar VesselPhysicsController: FSM de 2 modos (Jolt Local + Krakensbane <-> On-Rails) con sync atómico

| Campo | Valor |
| :--- | :--- |
| **ID** | `TECH-011` |
| **Tipo** | Technical Issue |
| **Épica** | EP-02 — Simulación Orbital y Vuelo Completo Tierra–Luna Procedural |
| **Feature** | FEAT-05 — Aerodinámica 360°, Oclusión Térmica, FSM de 2 Modos y Control de Actitud |
| **Milestone / Sprint** | `M1A` / Sprint 2 |
| **Prioridad / Estado** | `P0` / `Backlog` |
| **Estimación / SP** | `24 h` / `8 SP` |
| **Dependencias** | `US-001`, `TECH-009` |
| **Labels** | `P0-critico`, `tipo:tech-issue`, `fase-1a`, `area:fisica-jolt`, `area:godot` |

##### Contexto de Negocio y Técnico
Una decisión arquitectónica crítica (`ADR-002`) es limitar el motor físico a **exactamente 2 modos** (`Jolt Local + Krakensbane` ↔ `On-Rails`). Apagar Jolt en órbita rompe colisiones de staging, cofias y el futuro docking; por el contrario, mantener restos lejanos o naves bajo *Time Warp* `>= 5×` en Jolt satura el solver y destruye la precisión orbital. Además, KSP 1 y KSP 2 sufrieron históricamente 'patadas fantasma' de velocidad al conmutar entre física activa y *On-Rails*. `TECH-011` construye `VesselPhysicsController` (`FEAT-05`) con sincronización atómica libre de deriva.

##### Especificación Detallada
Implementar en `src/GodotGame/Core/VesselPhysicsController.cs` (apoyado por estados puros en `SimCore`) la máquina de estados determinista de **2 modos físicos** y gestión automática de la burbuja de física (`2–5 km`).

### 1. Estados exactos de la FSM (ADR-002)
- **Modo 1 — `JoltLocal` (`Jolt Local + Krakensbane`):**
  - Subestado `ActiveFlight`: nave controlada por `RigidBody3D` compuesto con marco de velocidad flotante (la velocidad local de la nave activa en Jolt ronda `~0 m/s` para operar en el punto dulce de Jolt, mientras la velocidad orbital real vive en `Vector3D` de 64 bits). Gravedad, empuje y aerodinámica aplicados en `_IntegrateForces`.
  - Subestado `Grounded_Clamped`: al posarse con velocidad relativa al terreno `< 0,2 m/s` durante `>= 0,5 s` sin empuje, congela mutaciones de `CenterOfMass` y prepara el anclaje `SurfaceState` (extensible por *Ground Clamps* en `US-011`). Al superar `TWR > 1` o desacople, retorna limpiamente a `ActiveFlight`.
- **Modo 2 — `OnRails` (Propagación analítica `UniversalKeplerPropagator`):**
  - Se activa automáticamente al activar *Time Warp* `>= 5×` (solo permitido sin empuje activo y fuera de atmósfera densa), o para cualquier etapa descartada/nave secundaria que supere **`2.000 m` de distancia o `400 m/s` de velocidad relativa** respecto a la nave activa.
  - Congela `RigidBody3D` (`Freeze = true`, `FreezeMode = Kinematic`) y propaga `(r64, v64)` analíticamente en `SimCore`.

### 2. Protocolo de sincronización atómica (Cero 'patadas' de velocidad)
- **Transición `JoltLocal → OnRails`:** ejecutada exclusivamente al final de `_PhysicsProcess`, leyendo posición/velocidad globales 64-bit del último paso consistente, anulando fuerzas/torques residuales del body, fijando `Freeze = true` y sembrando el estado `OrbitalState` atómicamente.
- **Transición `OnRails → JoltLocal`:** recalcula `(r64, v64)` en la época exacta del tick, re-centra `KrakensbaneManager` (poniendo velocidad local `~0`), descongela `RigidBody3D` con `LinearVelocity` y `AngularVelocity` exactos en el mismo frame y ejecuta `ResetPhysicsInterpolation()`.

##### Plan de Implementación
1. Definir la FSM pura `VesselPhysicsMode` (`JoltLocal`, `OnRails`) y `JoltSubState` (`ActiveFlight`, `GroundedClamped`) más validadores de transición en `src/SimCore/Physics/VesselModeStateMachine.cs`.
2. Implementar `src/GodotGame/Core/VesselPhysicsController.cs` ejecutando las transiciones atómicas estrictamente al cierre de `_PhysicsProcess` con anulación de fuerzas residuales y re-centrado del marco de velocidad flotante.
3. Implementar `PhysicsBubbleManager.cs` monitoreando etapas descartadas y naves secundarias: descarga automática a `OnRails` al exceder `2.000 m` o `400 m/s` relativos y promoción automática de vuelta a `JoltLocal` al aproximarse `< 2.000 m`.
4. Crear escena de prueba automatizada `SwitchStabilityTest.tscn` que ejecute **20 conmutaciones consecutivas `JoltLocal ↔ OnRails`** en órbita LEO midiendo la deriva total de posición (`< 1,0 m`) y error de velocidad (`< 0,01 m/s`).

##### Alcance
- **Qué entra (In Scope):**
  - FSM estricta de 2 modos (`JoltLocal` con subestados `ActiveFlight`/`GroundedClamped` ↔ `OnRails`).
  - Sincronización atómica al cierre de `_PhysicsProcess` sin patadas de velocidad.
  - Gestión automática de burbuja física (`2 km` / `400 m/s` relativos) para etapas descartadas.
- **Qué queda fuera (Out of Scope):**
  - Controles de usuario de *Time Warp* `100.000×` y *boil-off* analítico (cubiertos en `US-005`).
  - Implementación de *Ground Clamps* en pendientes polares LOLA (cubierto en `US-011`).
  - Tercer modo físico intermedio (explícitamente prohibido por `ADR-002`).

##### Entregables
- `src/SimCore/Physics/VesselModeStateMachine.cs` y tests en `SimCore.Tests`
- `src/GodotGame/Core/VesselPhysicsController.cs`
- `src/GodotGame/Core/PhysicsBubbleManager.cs`
- Escena de verificación `src/GodotGame/Scenes/SwitchStabilityTest.tscn`

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Desfase de 1 tick físico (`16,7 ms` → `~57 m` a velocidad LEO `1:5`) si la lectura de `Jolt` y el arranque de `Kepler` usan marcas de tiempo distintas. | Sincronizar ambos contra un único reloj monotónico `SimClock64` actualizado una sola vez por `_PhysicsProcess` y verificar deriva `< 1 m` en 20 switches consecutivos. |
| Etapa descartada oscilando continuamente en el borde exacto de `2.000 m` (*thrashing* `Jolt ↔ OnRails`). | Aplicar histéresis de burbuja: descargar a `OnRails` a `> 2.200 m` y re-promover a `JoltLocal` solo al bajar de `< 1.800 m`. |

##### Criterios de Aceptación
- [ ] En `SwitchStabilityTest.tscn`, 20 conmutaciones consecutivas `JoltLocal ↔ OnRails` en órbita LEO producen una deriva de posición acumulada `< 1,0 m`, error de velocidad `< 0,01 m/s` y `0` patadas visibles de actitud o posición.
- [ ] Etapas descartadas tras staging migran automáticamente a `OnRails` al superar `2.200 m` o `400 m/s` relativos sin *thrashing* en el borde (histéresis `1.800 / 2.200 m`), liberando cuerpos activos de Jolt.
- [ ] La transición `ActiveFlight ↔ Grounded_Clamped` (`v < 0,2 m/s` durante `0,5 s` sin empuje) ocurre deterministamente sin saltos de posición ni warnings de Jolt.
- [ ] El código mantiene estrictamente 2 modos físicos sin estados intermedios no aprobados en `ADR-002`.

##### Verificación QA
Ejecución de `SwitchStabilityTest.tscn` (20 conmutaciones), seguimiento de restos en staging y revisión de FSM en `QA-003`.

##### Referencias
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 2.2 #4 y Sección 3: Máquina de Estados de Física de 2 Modos)`
- `Simulador Espacial Realista en Godot.md (Sección 'Propagación sobre rieles frente a integradores')`
- `docs/adr/ADR-002`

---

<a id="us-004"></a>
#### [US-004] Controlar la actitud de la nave en atmósfera y vacío con TVC adaptativo, RCS y ruedas de reacción

| Campo | Valor |
| :--- | :--- |
| **ID** | `US-004` |
| **Tipo** | User Story |
| **Épica** | EP-02 — Simulación Orbital y Vuelo Completo Tierra–Luna Procedural |
| **Feature** | FEAT-05 — Aerodinámica 360°, Oclusión Térmica, FSM de 2 Modos y Control de Actitud |
| **Milestone / Sprint** | `M1A` / Sprint 2 |
| **Prioridad / Estado** | `P1` / `Backlog` |
| **Estimación / SP** | `16 h` / `5 SP` |
| **Dependencias** | `TECH-011` |
| **Labels** | `P1-alto`, `tipo:user-story`, `fase-1a`, `area:fisica-jolt` |

##### Contexto de Negocio y Técnico
Durante el ascenso de la primera etapa de un lanzador, la inercia de cabeceo cae hasta un **70 %** conforme se consume el propelente (`TECH-004`): un PID de ganancias fijas se vuelve inestable o excesivamente lento. Luego, al apagar el motor principal en el vacío, el TVC deja de generar torque y la nave depende de **ruedas de reacción** (que acumulan momento angular y se saturan) y **propulsores RCS** (que consumen propelente y desaturan las ruedas). `US-004` entrega el sistema unificado de control de actitud y SAS en `FEAT-05`.

##### Historia de Usuario
- **Como** piloto del simulador
- **Quiero** orientar mi nave de forma precisa tanto durante el ascenso atmosférico como en el vacío orbital
- **Para** pueda ejecutar giros gravitatorios suaves y apuntar mis maniobras con control realista de TVC, RCS y ruedas de reacción

##### Especificación Detallada
Implementar el controlador unificado de actitud (`AttitudeControlSystem.cs` en `SimCore` + actuadores en `GodotGame`) integrando control manual (`WASD`/`QE`), piloto automático **SAS** (Estabilidad, Prógrado, Retrógrado, Normal, Antinormal, Radial, Maniobra) y tres familias de actuadores físicos realistas.

### 1. TVC con PID adaptativo a la inercia instantánea
- Calcula el torque de control deseado usando error de cuaternión $\mathbf{q}_{\text{err}}$ y **término derivativo alimentado exclusivamente por velocidad angular medida** ($-K_d \cdot \boldsymbol{\omega}$, según `ADR-002`/`ADR-007`).
- Escala automáticamente las ganancias $K_p(t) = \omega_n^2 \cdot I(t)$ y $K_d(t) = 2\zeta\omega_n \cdot I(t)$ (amortiguamiento crítico $\zeta \approx 0{,}85\text{–}1{,}0$) leyendo la inercia instantánea de `RocketMassSteiner` y dividiendo por el brazo de palanca $|\mathbf{r}_{\text{engine}} - \mathbf{r}_{\text{CoM}}| \cdot F_{\text{thrust}}$ para comandar el ángulo de gimbal dentro de `±gimbalMaxDeg`.

### 2. Ruedas de reacción eléctricas con saturación real
- Al aplicar torque $\boldsymbol{\tau}_{\text{rw}}$ durante $\Delta t$, acumulan momento angular $\mathbf{H}_{\text{rw}} \leftarrow \mathbf{H}_{\text{rw}} - \boldsymbol{\tau}_{\text{rw}}\Delta t$ (consumiendo energía eléctrica en Wh).
- Al acercarse al límite $|H_i| \to H_{\max}$, el torque disponible en ese eje cae a `0` y el HUD muestra el porcentaje de saturación (`0–100 %`) y alerta `RW_SATURATED`.

### 3. Propulsores RCS y desaturación
- Actúan por impulsos en 3 ejes rotacionales (y traslación básica preparada) usando empuje real (`220 N` referencia Orion escalable por pieza) y consumiendo propelente RCS.
- Con `RCS` habilitado (`R`) o botón *Desaturar*, los propulsores aplican par opuesto mientras las ruedas descargan $\mathbf{H}_{\text{rw}} \to 0$ manteniendo la actitud estable.

### Casos borde
- Sin batería (`0 Wh`): las ruedas de reacción se desactivan manteniendo RCS funcional si hay propelente.
- Sin RCS ni TVC y ruedas saturadas: la nave conserva su momento angular libremente en vacío y el HUD advierte pérdida de autoridad de actitud.

##### Plan de Implementación
1. Implementar `src/SimCore/Control/AttitudePidController.cs` (ganancias auto-escaladas por inercia $I(t)$ y D-term estrictamente por $\boldsymbol{\omega}$ medida) y `ReactionWheelAndRcsModel.cs` (acumulación/saturación de $\mathbf{H}_{\text{rw}}$ y desaturación RCS) con tests `xUnit`.
2. Implementar `src/GodotGame/Core/AttitudeActuatorBridge.cs` leyendo comandos manuales (`WASD`/`QE`) y modos SAS (`T` activar/desactivar, selector de vector objetivo) y aplicando gimbal TVC, torque de ruedas y fuerzas RCS en `_IntegrateForces`.
3. Añadir indicadores mínimos en HUD de modo SAS activo, estado RCS (`ON/OFF`), porcentaje de saturación de ruedas de reacción y consumo de propelente RCS/batería.
4. Validar estabilidad en el ascenso del cohete de 2 etapas (caída de inercia del `70 %`) verificando error SAS `< 0,5°` y ejecutar escenario orbital de saturación y desaturación RCS.

##### Alcance
- **Qué entra (In Scope):**
  - PID TVC adaptativo a inercia $I(t)$ y brazo de palanca con D-term exclusivamente sobre $\boldsymbol{\omega}$ medida.
  - Ruedas de reacción eléctricas con acumulación y saturación de momento angular.
  - Propulsores RCS con consumo de propelente y rutina de desaturación de ruedas.
  - Modos SAS (Estabilidad, Prógrado, Retrógrado, Normal, Antinormal, Radial, Maniobra) y control manual `WASD`/`QE`.
- **Qué queda fuera (Out of Scope):**
  - Control de traslación 6DOF para Docking (Capítulo 2 `EPIC-001`).
  - VFX de chorros de gas frío RCS con partículas avanzadas (Fase 2 `US-018`).
  - Navball 3D completo (Fase 1A Sprint 4 `US-007`).

##### Entregables
- `src/SimCore/Control/AttitudePidController.cs` y `ReactionWheelAndRcsModel.cs`
- `src/SimCore.Tests/AttitudeControlTests.cs`
- `src/GodotGame/Core/AttitudeActuatorBridge.cs`

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Oscilaciones violentas al cambiar de etapa cuando la inercia y el brazo de palanca cambian en un solo frame. | Recalcular ganancias instantáneamente en el mismo tick del *staging* usando la nueva diagonal de inercia de `RocketMassSteiner` y acotar la velocidad angular máxima de giro del actuador de gimbal. |
| Consumo excesivo de propelente RCS por micro-correcciones innecesarias en SAS. | Introducir una banda muerta (*deadband*) de `0,25°` para RCS priorizando ruedas de reacción cuando no están saturadas. |

##### Criterios de Aceptación
- [ ] Dado un lanzador cuya inercia de cabeceo cae `~70 %` al vaciar la primera etapa, Cuando el jugador mantiene SAS en `Prógrado`, Entonces el TVC adaptativo (usando $\boldsymbol{\omega}$ medida) mantiene el error angular `< 0,5°` sin oscilaciones divergentes ni dientes de sierra.
- [ ] Dado una nave en vacío con el motor principal apagado y RCS desactivado, Cuando el jugador realiza giros repetidos usando ruedas de reacción, Entonces el momento angular acumulado $\mathbf{H}_{\text{rw}}$ crece hasta alcanzar el `100 %` de saturación, momento en el cual se emite alerta y el torque de rueda en ese eje cae a `0`.
- [ ] Dado una rueda de reacción saturada al `100 %`, Cuando el jugador activa RCS (`R`) y ejecuta desaturación, Entonces los propulsores RCS aplican par compensatorio consumiendo propelente RCS y reducen la saturación de la rueda por debajo del `10 %` manteniendo la nave estable.
- [ ] Dado una nave sin energía eléctrica (`0 Wh`) ni propelente RCS y con motores apagados, Cuando el jugador presiona teclas de actitud, Entonces la nave conserva su momento angular sin fuerzas fantasma y el HUD informa claramente la falta de autoridad de control.

##### Verificación QA
Tests unitarios `xUnit` en `AttitudeControlTests` + pruebas de ascenso y saturación/desaturación orbital en `QA-003`.

##### Referencias
- `Simulador Espacial Realista en Godot.md (Sección 'Control de actitud y calentamiento de reentrada')`
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 2.2 #4)`
- `docs/adr/ADR-002 y docs/adr/ADR-007`

---

<a id="qa-003"></a>
#### [QA-003] QA Sprint 2: Pruebas aerodinámicas 360°, oclusión de cofias, 20 switches Jolt<->On-Rails y saturación RCS

| Campo | Valor |
| :--- | :--- |
| **ID** | `QA-003` |
| **Tipo** | QA Task |
| **Épica** | EP-02 — Simulación Orbital y Vuelo Completo Tierra–Luna Procedural |
| **Feature** | FEAT-05 — Aerodinámica 360°, Oclusión Térmica, FSM de 2 Modos y Control de Actitud |
| **Milestone / Sprint** | `M1A` / Sprint 2 |
| **Prioridad / Estado** | `P0` / `Backlog` |
| **Estimación / SP** | `12 h` / `3 SP` |
| **Dependencias** | `US-003`, `US-004` |
| **Labels** | `P0-critico`, `tipo:qa`, `fase-1a`, `area:qa`, `area:fisica-jolt` |

##### Contexto de Negocio y Técnico
Sprint 2 (`FEAT-05`) concentra los subsistemas más propensos a bugs sutiles de física espacial: estabilidad aerodinámica 360°, oclusión de cofias/escudo térmico, supervivencia vs destrucción TPS en escala `1:5`, conmutación `JoltLocal ↔ OnRails` y control de actitud TVC/RCS. `QA-003` verifica todos los escenarios felices y casos borde de fallo antes de acoplar integradores numéricos y *Time Warp* `100.000×` en Sprint 3.

##### Especificación Detallada
Ejecutar la batería completa de QA de caja negra, integración y regresión sobre `TECH-010`, `US-003`, `TECH-011` y `US-004` en Godot 4.7.2 + `SimCore.Tests`.

### Matriz de Casos de Prueba (`QA-003`)
| ID | Área | Escenario / Entrada | Herramienta | Umbral / Resultado Esperado |
| :--- | :--- | :--- | :--- | :--- |
| **TC-01** | Aerodinámica | Barrido $0^\circ\text{–}360^\circ$, Mach `0,5→15`, cohete estable vs inestable, cápsula a `165°–180°` | `AeroPropEngineTests` (`xUnit`) | Pico $C_D$ en `M=0,8–1,2`, estabilidad/vuelco exactos, torque restaurador en `180°`, `0 B` heap |
| **TC-02** | Oclusión Cofia | Ascenso Max-Q con sonda en cofia cerrada → eyección a `50 km` en 2 valvas | Escena Godot + telemetría | Arrastre/calor interno `~0` cerrada; valvas libres sin golpear sonda; oclusión `OFF` tras eyectar |
| **TC-03** | Matriz TPS | 4 vuelos: (a) LEO + `LI-900`, (b) Lunar + `LI-900`, (c) Lunar + `Avcoat/PICA-X`, (d) Lunar nariz-adelante | `ThermalOcclusionAndTpsTests` + Godot | (a) y (c) sobreviven con ablativo decreciente; (b) y (d) fallan con causa `TPS_OVERHEAT` |
| **TC-04** | FSM 2 Modos | 20 switches consecutivos `JoltLocal ↔ OnRails` en LEO + descarga restos `> 2,2 km` | `SwitchStabilityTest.tscn` | Deriva `< 1,0 m`, error vel `< 0,01 m/s`, `0` Kraken, `0` thrashing en borde de burbuja |
| **TC-05** | TVC + SAS | Ascenso 2 etapas con caída de inercia `-70 %` en modo SAS `Prógrado` | Escena vuelo + log angular | Error angular `< 0,5°`, `0` oscilación divergente tras staging |
| **TC-06** | Ruedas + RCS | Rotación continua en vacío hasta `100 %` saturación → desaturación con RCS → caso `0 Wh` | Escena orbital + `AttitudeControlTests` | Saturación visible, desaturación `< 10 %` consumiendo RCS, sin fuerzas fantasma a `0 Wh` |
| **TC-07** | Regresión | Suite completa `SimCore.Tests` + verificación `0` pausas GC Gen2 | `dotnet test` + VS 2026 | 100 % verde `< 1 s`, `0` pausas GC Gen2 |

### Plantilla de Evidencia QA (`docs/qa/QA-003_report.md`)
- Commit hash, tabla Pass/Fail `TC-01`..`TC-07`, log numérico de las 20 conmutaciones, tabla de resultados de la matriz TPS y listado de bugs (`0` `P0`/`P1`).

##### Plan de Implementación
1. Ejecutar toda la suite `dotnet test` (`TC-01`, `TC-03` unitario, `TC-06` unitario, `TC-07`) verificando 100 % verde en `< 1 s`.
2. Ejecutar los 4 escenarios de reentrada y el escenario de cofia en Godot 4.7.2 (`TC-02`, `TC-03`), registrando temperaturas pico, ablación consumida y códigos de fallo.
3. Ejecutar `SwitchStabilityTest.tscn` (`TC-04`) registrando la tabla de posición/velocidad tras cada una de las 20 conmutaciones y el traspaso de etapas descartadas a `OnRails`.
4. Ejecutar las pruebas de SAS/TVC y saturación/desaturación de ruedas de reacción (`TC-05`, `TC-06`) y registrar el informe final en `docs/qa/QA-003_report.md`.

##### Alcance
- **Qué entra (In Scope):**
  - Ejecución completa de la matriz `TC-01`..`TC-07` sobre Sprint 2 (`FEAT-05`).
  - Validación de casos felices y casos de destrucción controlada (TPS, Max-Q, `0 Wh`).
  - Reporte `docs/qa/QA-003_report.md` y triage de defectos.
- **Qué queda fuera (Out of Scope):**
  - Pruebas de *Time Warp* `100.000×` y `F5`/`F9` (`QA-004`).
  - Pruebas de `Navball3D` y `MapView` (`QA-005`).

##### Entregables
- `docs/qa/QA-003_report.md` con resultados `TC-01`..`TC-07`
- Log de deriva de 20 conmutaciones `JoltLocal ↔ OnRails` y tabla de matriz aerotérmica

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Validar la reentrada lunar solo en `xUnit` y no en vuelo real dentro de Godot, pasando por alto giros inestables de la cápsula en Jolt. | Exigir ejecución completa en escena 3D de Godot 4.7.2 en `TC-03` comprobando estabilización pasiva escudo-adelante. |
| Aceptar una deriva de `1,5–2 m` en las 20 conmutaciones `JoltLocal ↔ OnRails` pensando que es insignificante, cuando tras 100 ciclos altera el perilunio en kilómetros. | Fijar umbral estricto `< 1,0 m` en `TC-04` y clasificar cualquier superación como defecto bloqueante `P0` antes de cerrar Sprint 2. |

##### Criterios de Aceptación
- [ ] Matriz de reentrada de 4 escenarios (`LEO+LI-900`, `Lunar+LI-900`, `Lunar+Avcoat/PICA-X`, `Lunar nariz-adelante`) y oclusión de cofia aprobadas al 100 % tanto en `xUnit` como en escena Godot.
- [ ] Prueba automatizada de 20 switches `JoltLocal ↔ OnRails` registra deriva `< 1,0 m`, error de velocidad `< 0,01 m/s` y `0` *Kraken*.
- [ ] Pruebas de TVC/SAS (`< 0,5°` con `-70 %` de inercia) y saturación/desaturación de ruedas de reacción + RCS aprueban todos los casos felices y borde.
- [ ] `docs/qa/QA-003_report.md` publicado con `0` defectos `P0`/`P1` abiertos.

##### Verificación QA
Auto-verificado mediante evidencias trazables en `docs/qa/QA-003_report.md`, logs de `SwitchStabilityTest.tscn` y `dotnet test`.

##### Referencias
- `docs/backlog/DOR_Y_DOD.md (Sección 5: Nivel 2 y Nivel 4 de QA)`
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 2.2 #4 y #5)`

---

<a id="tech-012"></a>
#### [TECH-012] Implementar integrador RK4 paso fijo (con substeps en reentrada) acoplado a OrbitalEngine64

| Campo | Valor |
| :--- | :--- |
| **ID** | `TECH-012` |
| **Tipo** | Technical Issue |
| **Épica** | EP-02 — Simulación Orbital y Vuelo Completo Tierra–Luna Procedural |
| **Feature** | FEAT-06 — Integración RK4/RK45, Time Warp Sin Tunneling y Guardado de Misiones |
| **Milestone / Sprint** | `M1A` / Sprint 3 |
| **Prioridad / Estado** | `P0` / `Backlog` |
| **Estimación / SP** | `24 h` / `5 SP` |
| **Dependencias** | `TECH-006`, `TECH-010` |
| **Labels** | `P0-critico`, `tipo:tech-issue`, `fase-1a`, `area:simcore`, `area:orbital` |

##### Contexto de Negocio y Técnico
Mientras la propagación analítica por Variables Universales (`TECH-006`) gobierna el vuelo de costa `On-Rails`, las fases propulsadas (empuje con masa variable $m(t)$) y el vuelo atmosférico (arrastre cuadrático no conservativo $\propto -v^2\hat{\mathbf{v}}$) no admiten solución analítica cerrada. Además, `ADR-004` descartó Yoshida-4 porque los integradores simplécticos pierden sus propiedades hamiltonianas ante fuerzas disipativas y masa variable. `TECH-012` implementa en `SimCore` (`FEAT-06`) un integrador **RK4 de paso fijo con sub-pasos adaptativos en reentrada** acoplado a `OrbitalEngine64`.

##### Especificación Detallada
Implementar en `src/SimCore/Orbital/Rk4TrajectoryIntegrator.cs` el integrador clásico Runge-Kutta de 4.º orden en doble precisión (`Vector3D`, `double`) sincronizado con `_PhysicsProcess` (`dt = 1/60 s`) y con subdivisión automática de pasos durante aceleraciones o gradientes aerotérmicos elevados.

### 1. Ecuaciones de estado acopladas (`State64`)
- Estado: $(\mathbf{r}, \mathbf{v}, m)$ en coordenadas 64 bits centradas en el astro dominante de la SOI.
- Derivada de estado $\mathbf{f}(t, \mathbf{r}, \mathbf{v}, m)$:
  - $\dot{\mathbf{r}} = \mathbf{v}$
  - $\dot{\mathbf{v}} = -\frac{\mu}{\|\mathbf{r}\|^3}\mathbf{r} + \frac{\mathbf{F}_{\text{thrust}}(t, P_a(r)) + \mathbf{F}_{\text{aero}}(\mathbf{r}, \mathbf{v})}{m}$
  - $\dot{m} = -\dot{m}_{\text{prop}}(t)$ (acotado al propelente restante de la etapa activa).
- Cuatro etapas clásicas $(k_1, k_2, k_3, k_4)$ sin asignaciones en heap (`readonly struct` y `in` refs).

### 2. Sub-stepping automático en reentrada y alto empuje
- Si la aceleración total supera **`4 g`** (`39,23 m/s²`) o el gradiente de densidad atmosférica $|\Delta\rho / \rho| > 0{,}05$ en el tick, subdividir `dt = 1/60 s` en $N \in [2, 8]$ sub-pasos iguales (`dt_sub = dt / N`) manteniendo estabilidad numérica y evitando picos artificiales en `SuttonGravesScaled`.

### 3. Acoplamiento con `OrbitalEngine64`
- Proveer interfaz `IAccelerationModel` (gravedad central + De Laval + `AeroPropEngine`) y verificación de conservación cuando $\mathbf{F}_{\text{thrust}} = \mathbf{F}_{\text{aero}} = 0$.

##### Plan de Implementación
1. Definir `OrbitalDynamicState` (`readonly record struct`: `Position`, `Velocity`, `MassKg`, `TimeSeconds`) y `IAccelerationModel` en `src/SimCore/Orbital/`.
2. Implementar `Rk4TrajectoryIntegrator.Step(in OrbitalDynamicState state, double dt, IAccelerationModel model)` con detección automática de sub-pasos (`a > 4 g` o gradiente atmosférico alto, máx. `8` sub-pasos).
3. Acoplar `Rk4TrajectoryIntegrator` a `OrbitalEngine64` para actualizar el estado global 64-bit durante `JoltLocal` en fases propulsadas y atmosféricas.
4. Escribir `src/SimCore.Tests/Rk4IntegratorTests.cs` verificando: (a) quemado con masa variable $m(t)$ contra Tsiolkovski exacto, (b) caída libre con arrastre cuadrático contra solución analítica $v_t = \sqrt{mg / (\frac{1}{2}\rho C_D A)}$, (c) estabilidad en reentrada `> 6 g` con sub-pasos y (d) `0 B` asignados en `100.000` pasos.

##### Alcance
- **Qué entra (In Scope):**
  - Integrador RK4 en 64 bits con masa variable $m(t)$ y arrastre aerodinámico.
  - Sub-stepping automático bajo aceleración `> 4 g` o gradiente atmosférico alto.
  - Acoplamiento a `OrbitalEngine64` y suite `xUnit` completa con benchmark `0 B` heap.
- **Qué queda fuera (Out of Scope):**
  - Integrador simpléctico Yoshida-4 / N-cuerpos (descartado en `ADR-004`).
  - Solver predictivo asíncrono RK45 adaptativo para nodos de maniobra (`TECH-013`).
  - Propagación `On-Rails` (ya cubierta por `TECH-006`).

##### Entregables
- `src/SimCore/Orbital/OrbitalDynamicState.cs` y `IAccelerationModel.cs`
- `src/SimCore/Orbital/Rk4TrajectoryIntegrator.cs`
- `src/SimCore/Orbital/OrbitalEngine64.cs`
- `src/SimCore.Tests/Rk4IntegratorTests.cs`

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Agotamiento de propelente a mitad de un paso `dt`, integrando masa por debajo de la masa seca en las etapas intermedias $k_2..k_4$. | Calcular el instante exacto de corte $t_{\text{burnout}} = m_{\text{prop}} / \dot{m}$ y partir el paso en `[0, t_burnout]` propulsado + `[t_burnout, dt]` en costa. |
| Asignación de closures o interfaces boxed al invocar `IAccelerationModel` dentro del bucle físico. | Usar restricción genérica `where TModel : struct, IAccelerationModel` (devirtualización JIT en `.NET 8`) verificada con test de `0 B` heap. |

##### Criterios de Aceptación
- [ ] `Rk4IntegratorTests` valida la integración de un quemado con masa variable $m(t)$ en vacío reproduciendo el $\Delta v$ teórico de Tsiolkovski con error relativo `< 10^{-6}`.
- [ ] La caída libre con arrastre cuadrático en atmósfera uniforme converge a la velocidad terminal analítica con error `< 0,05 %`.
- [ ] En una trayectoria de reentrada lunar con desaceleración pico `> 6 g`, el sub-stepping automático se activa manteniendo suavidad numérica sin picos artificiales en flujo térmico Sutton-Graves.
- [ ] Un benchmark unitario de `100.000` pasos `Rk4TrajectoryIntegrator.Step` confirma `0 B` asignados en el heap gestionado.

##### Verificación QA
Ejecución de `dotnet test --filter Rk4IntegratorTests` y validación de estabilidad en reentrada/GC durante `QA-004`.

##### Referencias
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 2.2 #3: Error de Yoshida-4 y elección RK4 paso fijo)`
- `docs/adr/ADR-004`

---

<a id="tech-013"></a>
#### [TECH-013] Implementar solver predictivo asíncrono RK45 adaptativo para maniobras con CancellationToken en _ExitTree()

| Campo | Valor |
| :--- | :--- |
| **ID** | `TECH-013` |
| **Tipo** | Technical Issue |
| **Épica** | EP-02 — Simulación Orbital y Vuelo Completo Tierra–Luna Procedural |
| **Feature** | FEAT-06 — Integración RK4/RK45, Time Warp Sin Tunneling y Guardado de Misiones |
| **Milestone / Sprint** | `M1A` / Sprint 3 |
| **Prioridad / Estado** | `P0` / `Backlog` |
| **Estimación / SP** | `24 h` / `8 SP` |
| **Dependencias** | `TECH-012` |
| **Labels** | `P0-critico`, `tipo:tech-issue`, `fase-1a`, `area:simcore`, `area:orbital` |

##### Contexto de Negocio y Técnico
Cuando el jugador arrastra un nodo de maniobra de 6 ejes en `MapView` (`US-008`), el simulador debe predecir en tiempo real (`< 50 ms`) tanto trayectorias impulsivas como quemados finitos de varios minutos (cuya ejecución real se centra en $T - t_b/2$), sin congelar el hilo principal de renderizado de Godot. Además, en Godot 4 `.NET`, dejar tareas asíncronas huérfanas sin cancelar al cerrar escena o recompilar bloquea la descarga de `AssemblyLoadContext`, obligando a reiniciar el editor. `TECH-013` construye el solver predictivo asíncrono **Dormand-Prince RK45** con cancelación estricta en `_ExitTree()` (`FEAT-06`).

##### Especificación Detallada
Implementar en `src/SimCore/Orbital/DormandPrinceRk45Solver.cs` el integrador adaptativo de orden 5(4) con control de paso por error local, y en `src/GodotGame/Core/AsyncManeuverPredictor.cs` el planificador asíncrono seguro con `CancellationToken`.

### 1. Integrador Dormand-Prince RK45 (`SimCore`)
- Tabla de Butcher estándar DOPRI5 (7 etapas con propiedad FSAL — *First Same As Last*, solo 6 evaluaciones efectivas por paso).
- Control de paso adaptativo PI sobre error escalado $e = \max_i \frac{|y_{5,i} - y_{4,i}|}{\text{atol} + \text{rtol} \cdot \max(|y_i|, |y_{5,i}|)}$ (por defecto `rtol = 1e-8`, `atol = 1e-4`), ajustando $h_{\text{next}}$ en $[h_{\min}, h_{\max}]$ con factor de seguridad `0,9`.
- Cálculo de duración exacta de quemado finito $t_b$ integrando masa decreciente por etapa (incluso si el nodo requiere *staging* intermedio) y horario de encendido centrado en **$T_{\text{node}} - t_b/2$**.
- Salida empaquetada en un buffer reutilizable de puntos muestreados + eventos de cruce SOI (`SoiDetectorBrent`) y Ap/Pe.

### 2. Planificación asíncrona segura en Godot 4 (`AsyncManeuverPredictor.cs`)
- Patrón *latest-wins* con cancelación cooperativa: al arrastrar un manejador en `MapView`, cancela inmediatamente el cálculo previo mediante un `CancellationTokenSource` vinculado (`CreateLinkedTokenSource`) al token maestro del nodo.
- **Protección `AssemblyLoadContext` (`ADR-004`):** en `public override void _ExitTree()`, dispara `Cancel()`, espera brevemente (`<= 50 ms`) el cierre cooperativo del worker y llama `Dispose()` del `CancellationTokenSource`, garantizando `0` tareas vivas tras la descarga del dominio.

##### Plan de Implementación
1. Implementar `src/SimCore/Orbital/DormandPrinceRk45Solver.cs` (coeficientes DOPRI5, control de paso adaptativo, `CancellationToken` comprobado cada iteración y cálculo de quemado finito centrado en $t_b/2$).
2. Escribir `src/SimCore.Tests/Rk45PredictorTests.cs` verificando: (a) precisión de trayectoria de transferencia TLI y tiempo de quemado `< 0,5 %` frente a simulación `Rk4TrajectoryIntegrator` paso a paso, (b) cancelación cooperativa inmediata (< 5 ms) al activar el `CancellationToken` y (c) latencia `< 50 ms` para una predicción Tierra→Luna completa.
3. Implementar `src/GodotGame/Core/AsyncManeuverPredictor.cs` en `GodotGame` con estrategia *latest-wins*, entrega de resultados vía cola lock-free al hilo principal y limpieza estricta en `_ExitTree()`.
4. Ejecutar prueba de estrés en el editor de Godot 4.7.2: disparar predicciones continuas y recargar/recompilar el assembly C# 5 veces consecutivas verificando `0` errores de descarga de `AssemblyLoadContext`.

##### Alcance
- **Qué entra (In Scope):**
  - Solver Dormand-Prince RK45 adaptativo en `SimCore` con soporte para quemados finitos y `CancellationToken`.
  - Orquestador asíncrono `AsyncManeuverPredictor` en `GodotGame` con cancelación en `_ExitTree()`.
  - Cálculo exacto de $t_b$ y encendido centrado en $T - t_b/2$ (incluyendo múltiples etapas).
- **Qué queda fuera (Out of Scope):**
  - UI 3D de manejadores de 6 ejes y renderizado de líneas orbitales en `MapView` (cubierto en `US-008`).
  - Integración en tiempo real del vuelo activo (`TECH-012`).

##### Entregables
- `src/SimCore/Orbital/DormandPrinceRk45Solver.cs`
- `src/SimCore/Orbital/FiniteBurnPlanner.cs`
- `src/SimCore.Tests/Rk45PredictorTests.cs`
- `src/GodotGame/Core/AsyncManeuverPredictor.cs`

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Fallo al descargar `AssemblyLoadContext` en Godot 4 al recompilar C# por un `Task` bloqueado sin revisar `CancellationToken`. | Comprobar `ct.ThrowIfCancellationRequested()` en cada paso del bucle DOPRI5 y garantizar limpieza y `Dispose()` determinista en `_ExitTree()`. |
| Saturación de CPU si arrastrar el mouse dispara 120 cálculos RK45 por segundo. | Implementar patrón *coalescing / latest-wins* (máximo 1 cálculo activo en vuelo, descartando estados intermedios obsoletos). |

##### Criterios de Aceptación
- [ ] Recalcular una predicción completa de transferencia Tierra–Luna (quemado finito + costa hasta encuentro SOI lunar) toma `< 50 ms` en Ryzen 5 5500 sin congelar el hilo principal (`>= 60 FPS` estables durante arrastre continuo).
- [ ] El tiempo de quemado $t_b$ y el encendido centrado en $T - t_b/2$ concuerdan con error `< 0,5 %` respecto a ejecutar el quemado real paso a paso con `Rk4TrajectoryIntegrator`.
- [ ] Activar el `CancellationToken` aborta cualquier cálculo en curso en `< 5 ms` sin excepciones no manejadas.
- [ ] Recargar/recompilar el assembly C# en el editor de Godot 4.7.2 cinco veces consecutivas tras ejecutar predicciones asíncronas produce `0` errores de descarga de `AssemblyLoadContext`.

##### Verificación QA
Tests `xUnit` en `Rk45PredictorTests` + prueba de 5 recargas de `AssemblyLoadContext` y latencia `< 50 ms` en `QA-004`.

##### Referencias
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 2.2 #3: Solver predictivo asíncrono RK45 y AssemblyLoadContext)`
- `Simulador Espacial Realista en Godot.md (Sección 'Instrumentación de interfaz imprescindible')`
- `docs/adr/ADR-004`

---

<a id="us-005"></a>
#### [US-005] Acelerar el tiempo hasta 100.000x con frenado automático en SOI y boil-off analítico sin aliasing

| Campo | Valor |
| :--- | :--- |
| **ID** | `US-005` |
| **Tipo** | User Story |
| **Épica** | EP-02 — Simulación Orbital y Vuelo Completo Tierra–Luna Procedural |
| **Feature** | FEAT-06 — Integración RK4/RK45, Time Warp Sin Tunneling y Guardado de Misiones |
| **Milestone / Sprint** | `M1A` / Sprint 3 |
| **Prioridad / Estado** | `P0` / `Backlog` |
| **Estimación / SP** | `24 h` / `8 SP` |
| **Dependencias** | `TECH-006`, `TECH-011` |
| **Labels** | `P0-critico`, `tipo:user-story`, `fase-1a`, `area:orbital`, `area:materiales` |

##### Contexto de Negocio y Técnico
Un tránsito lunar dura entre 2 y 5 días (incluso a escala 1:5 toma ~1–2 días simulados). Sin aceleración temporal de hasta `100.000×`, el jugador esperaría horas reales; pero acelerar el tiempo ingenuamente rompe dos cosas críticas: (1) atraviesa la SOI móvil de la Luna o el suelo sin frenar (*tunneling*), y (2) provoca *aliasing* catastrófico de eclipses si se muestrea la sombra solar con pasos fijos (p. ej., 15 min coincidiendo siempre con noche o siempre con día), arruinando el cálculo de baterías y *boil-off* criogénico. `US-005` entrega el sistema de *Time Warp* seguro y el modelo analítico de cono de sombra de `FEAT-06`.

##### Historia de Usuario
- **Como** jugador
- **Quiero** acelerar el tiempo hasta 100.000x durante tránsitos lunares de varios días sin perder encuentros ni distorsionar eclipses
- **Para** pueda completar misiones espaciales realistas en minutos sin arruinar la física ni el boil-off

##### Especificación Detallada
Implementar en `SimCore` y `GodotGame` los controles de aceleración temporal **`TimeWarpManager`** (`1×` a `100.000×`) con frenado automático de seguridad y el modelo analítico de **fracción de cono de sombra orbital** (`ADR-006`).

### 1. Escala de niveles de Time Warp y reglas de seguridad
- Niveles `On-Rails`: `1×`, `5×`, `10×`, `50×`, `100×`, `1.000×`, `10.000×`, `100.000×` (teclas `.` / `,` y barra visual en HUD).
- **Guardas automáticas de entrada/salida:**
  - Imposible subir `>= 5×` mientras haya empuje activo (`throttle > 0`) o altitud por debajo del límite atmosférico seguro (`< 75 km` en 1:5) o superficie no anclada; mostrar aviso breve explicando el motivo.
  - **Frenado automático en SOI:** en cada tick `On-Rails`, `SoiDetectorBrent` (`TECH-006`) inspecciona el intervalo $[t, t + \Delta t_{\text{warp}}]$. Si detecta entrada/salida de SOI lunar, recorta el paso exactamente antes del cruce, reduce el warp suavemente hasta `1×` (o `10×` configurable) y notifica en HUD `"Entrando en SOI Lunar — Time Warp reducido"`.
  - **Frenado automático en atmósfera / colisión / nodo de maniobra:** reduce automáticamente a `1×` al aproximarse a `< 10 km` del techo atmosférico, `< 5 km` sobre terreno lunar o `60 s` antes de $T_{\text{node}} - t_b/2$.

### 2. Boil-off criogénico y baterías sin *aliasing* (`OrbitalEclipseBoiloffModel.cs`)
- Cuando `dt <= T_orbit / 10`: evaluación instantánea cilíndrica/cónica de sombra Tierra/Luna respecto al Sol.
- Cuando **`dt > T_orbit / 10`** (órbitas rápidas bajo warp alto): calcular analíticamente la **fracción geométrica exacta de arco en cono de sombra** $f_{\text{eclipse}} \in [0, 1]$ sobre la elipse orbital (ecuación analítica de intersección órbita–cilindro de sombra) para integrar la carga solar de baterías y la tasa de evaporación *boil-off* (LOX `~0,2 %/día`, LH₂ `~1,4 %/día` base calibrada por insolación/sombra), eliminando todo *aliasing* de eclipses.

##### Plan de Implementación
1. Implementar `src/SimCore/Thermal/OrbitalEclipseBoiloffModel.cs` calculando sombra instantánea (para `dt <= T/10`) y fracción geométrica analítica de eclipse por órbita (para `dt > T/10`), acoplado al balance de baterías y *boil-off* de LOX/LH₂.
2. Escribir tests `xUnit` en `SimCore.Tests/EclipseAndBoiloffTests.cs` comparando 100 órbitas LEO aceleradas (`dt > T/10`) contra integración tick-a-tick de 1 s, exigiendo error `< 1,0 %` y ausencia total de *aliasing*.
3. Implementar `src/GodotGame/Core/TimeWarpManager.cs` conectando `VesselPhysicsController` (`TECH-011`), `SoiDetectorBrent` (`TECH-006`) y `OrbitalEclipseBoiloffModel`, con frenado automático en SOI, atmósfera, superficie y pre-maniobra.
4. Añadir controles de teclado (`.` / `,` / `Escape` a `1×`) y widget minimalista de reloj universal (`MET` / `UT`) + indicador de warp y alertas de frenado automático en HUD.

##### Alcance
- **Qué entra (In Scope):**
  - Niveles de *Time Warp* `1×` hasta `100.000×` en modo `On-Rails`.
  - Frenado automático predictivo en bordes de SOI (Brent), atmósfera, proximidad superficial y nodos de maniobra.
  - Modelo analítico de fracción de cono de sombra orbital (`dt > T/10`) para baterías y *boil-off* criogénico.
- **Qué queda fuera (Out of Scope):**
  - Simulador de base lunar `LunarBaseCatchUpSim` (Capítulo 2 `EPIC-006`, explícitamente excluido de `SimCore` v1.0 por `ADR-006`).
  - Physics Warp (`2×–4×` acelerando Jolt en atmósfera — diferido/no requerido en Cap. 1).

##### Entregables
- `src/SimCore/Thermal/OrbitalEclipseBoiloffModel.cs`
- `src/SimCore.Tests/EclipseAndBoiloffTests.cs`
- `src/GodotGame/Core/TimeWarpManager.cs`
- Controles y widget de Time Warp / reloj universal en `src/GodotGame/FlightUI/`

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Oscilación de warp si el jugador vuelve a subir a `100.000×` justo a 2 segundos del borde SOI. | Capar dinámicamente el nivel máximo de warp permitido en función de la distancia temporal al siguiente evento crítico (`SOI`, atmósfera, terreno). |
| Desfase entre la posición visual de la Luna en `ScaledSpace` y el cálculo de SOI en `SimCore` durante `100.000×`. | Alimentar tanto `ScaledSpaceCameraRig` como `SoiDetectorBrent` exclusivamente desde el mismo `CelestialEphemeris.Evaluate(simClock64.UniversalTime)`. |

##### Criterios de Aceptación
- [ ] Dado una nave en transferencia translunar con Time Warp a `100.000×`, Cuando se aproxima al borde de la SOI móvil de la Luna, Entonces `SoiDetectorBrent` detecta el cruce con `0` *tunneling* (error `< 0,1 s`), frena automáticamente el Time Warp antes de cruzar y muestra una notificación clara en el HUD.
- [ ] Dado una nave en LEO con tanques criogénicos (LOX/LH₂) y paneles/baterías acelerada durante 100 órbitas completas (`dt > T/10`), Cuando se calcula la insolación y el *boil-off*, Entonces el modelo analítico de fracción de cono de sombra presenta `< 1,0 %` de error respecto a simulación tick-a-tick y `0` *aliasing* de eclipses.
- [ ] Dado una nave en trayectoria descendente hacia la atmósfera terrestre o hacia la superficie lunar bajo Time Warp `>= 100×`, Cuando cruza el umbral de seguridad (`+10 km` sobre atmósfera o `5 km` AGL lunar), Entonces el sistema cancela automáticamente el warp a `1×` sin atravesar el terreno.
- [ ] Dado una nave con motores encendidos o dentro de atmósfera densa, Cuando el jugador intenta subir el warp a `>= 5×`, Entonces el sistema bloquea la transición a `On-Rails` e informa el motivo en pantalla.

##### Verificación QA
Tests `xUnit` de 100 órbitas en `EclipseAndBoiloffTests` + batería de 10 trayectorias TLI a `100.000×` en `QA-004`.

##### Referencias
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 2.2 #3 y #8: SOI sin tunneling y cono de sombra analítico sin LunarBaseCatchUpSim)`
- `docs/adr/ADR-004 y docs/adr/ADR-006`

---

<a id="us-006"></a>
#### [US-006] Guardar y cargar misiones en cualquier punto (tránsito orbital y superficie rotante) con quicksave F5/F9

| Campo | Valor |
| :--- | :--- |
| **ID** | `US-006` |
| **Tipo** | User Story |
| **Épica** | EP-02 — Simulación Orbital y Vuelo Completo Tierra–Luna Procedural |
| **Feature** | FEAT-06 — Integración RK4/RK45, Time Warp Sin Tunneling y Guardado de Misiones |
| **Milestone / Sprint** | `M1A` / Sprint 3 |
| **Prioridad / Estado** | `P1` / `Backlog` |
| **Estimación / SP** | `20 h` / `5 SP` |
| **Dependencias** | `TECH-007`, `TECH-011`, `US-005` |
| **Labels** | `P1-alto`, `tipo:user-story`, `fase-1a`, `area:persistencia` |

##### Contexto de Negocio y Técnico
Los vuelos espaciales realistas exigen maniobras críticas (captura lunar, descenso polar, reentrada) donde los jugadores necesitan guardar y recargar en segundos (`F5`/`F9`) sin perder la trayectoria de precisión 64-bit ni sufrir el clásico bug de naves que explotan o se entierran en astros rotantes al recargar. `US-006` conecta el contrato `PersistenceService` JSON v1 (`TECH-007`) con el runtime completo de Godot (`VesselPhysicsController` y `TimeWarpManager`) dentro de `FEAT-06`.

##### Historia de Usuario
- **Como** jugador
- **Quiero** guardar y recargar mis misiones rápidamente tanto en órbita como posado en un planeta
- **Para** pueda practicar maniobras exigentes y retomar viajes lunares largos sin perder mi progreso

##### Especificación Detallada
Integrar el sistema completo de guardado y carga de misiones (`MissionSaveLoadCoordinator.cs`) en Godot 4.7.2 soportando **Quicksave (`F5`)**, **Quickload (`F9`)**, guardados con nombre desde menú de pausa y recuperación segura ante archivos dañados.

### Flujo del usuario y estados
1. **Quicksave (`F5`):** captura atómicamente al cierre de `_PhysicsProcess` el reloj universal 64-bit (`SimClock64`), preset de reglas (`1:5` o `1:1`), estado de cada nave discriminado estrictamente (`OrbitalState` en vuelo u órbita vs `SurfaceState` si `Grounded_Clamped`), índice de etapa, recursos (`kerolox_kg`, `hydrolox_kg`, `apcp_kg`, `rcs_kg`, `electric_wh`, `ablator_kg`), estado de oclusión/cofias y nodos de maniobra activos. Escribe JSON v1 atómicamente (`< 500 ms` sin congelar el juego) y muestra toast `"Partida guardada (quicksave.json)"`.
2. **Quickload (`F9`):** pausa física, limpia entidades y tareas asíncronas (`CancellationToken`), deserializa `SaveGameV1`, restaura `SimClock64` y `CelestialEphemeris`, reconstruye la nave desde su blueprint JSON, posiciona en `OrbitalState` (re-centrando `KrakensbaneManager`) o en `SurfaceState` (proyectando `(lat, lon)` sobre la elevación actual del terreno + `altAboveTerrain` y activando `Grounded_Clamped`) y reanuda física sin saltos.
3. **Casos borde:**
   - Guardar durante `TimeWarp >= 5×`: guarda estado exacto `OnRails` y al recargar inicia seguro en `1×`.
   - Archivo corrupto, truncado o `schemaVersion` incompatible: muestra diálogo modal claro en español sin crashear ni borrar el archivo original, permitiendo volver al menú o reintentar.

##### Plan de Implementación
1. Extender `SaveGameV1` en `SimCore` si hace falta almacenar lista de nodos de maniobra activos, masa ablativa restante y flags de cofia/etapas manteniendo retrocompatibilidad estricta con `schemaVersion = 1`.
2. Implementar `src/GodotGame/Core/MissionSaveLoadCoordinator.cs` encargándose de la captura atómica en `_PhysicsProcess`, serialización vía `PersistenceService` (en disco `user://saves/<campaign>/`) y reconstrucción limpia de escena/física/Krakensbane.
3. Conectar hotkeys `F5` (Quicksave) y `F9` (Quickload) + panel minimalista de Guardar/Cargar en el menú de pausa (`Escape`) con notificaciones toast y manejo modal de errores de lectura.
4. Probar el ciclo completo de guardado/recarga en 5 escenarios: (1) rampa terrestre, (2) ascenso atmosférico, (3) LEO, (4) tránsito TLI midiendo desvío en perilunio (`< 10 m`), y (5) posado en superficie lunar rotante adelantando el reloj.

##### Alcance
- **Qué entra (In Scope):**
  - Integración runtime de `PersistenceService` JSON v1 con Godot (`OrbitalState` y `SurfaceState`).
  - Quicksave (`F5`), Quickload (`F9`) y guardado/carga nombrado desde menú de pausa.
  - Reconstrucción segura sobre astros rotantes sin enterramiento ni explosiones Jolt.
  - Manejo controlado de archivos JSON corruptos o incompatibles.
- **Qué queda fuera (Out of Scope):**
  - Guardado en la nube (Steam Cloud) o compresión binaria propietaria.
  - Serialización de estados de Base Lunar / ECLSS / ISRU (Capítulo 2 `EPIC-006`).
  - Gestor completo de múltiples campañas con selector 1:5 vs 1:1 (Fase 2 `US-021`).

##### Entregables
- `src/GodotGame/Core/MissionSaveLoadCoordinator.cs`
- UI de pausa Guardar/Cargar y toasts en `src/GodotGame/FlightUI/`
- Tests de integración de los 5 estados de guardado/carga

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| La nave recargada en `SurfaceState` aparece antes de que `TerrainColliderStreamer` genere el `ConcavePolygonShape3D` debajo suyo y cae hacia el centro de la Luna. | Mantener la nave congelada en `Grounded_Clamped` durante el frame de recarga hasta confirmar que el chunk de colisión bajo `(lat, lon)` completó `SetFaces()`, y recién entonces soltar la física. |
| Escritura síncrona lenta en disco provocando un micro-cuelgue visible al pulsar `F5`. | Capturar el snapshot inmutable `SaveGameV1` en `< 1 ms` en el hilo principal y volcar a disco de forma asíncrona (`< 500 ms` total). |

##### Criterios de Aceptación
- [ ] Dado una nave en inyección translunar (TLI) rumbo a la Luna, Cuando el jugador guarda con `F5` y recarga con `F9`, Entonces la trayectoria predicha en el perilunio difiere estrictamente `< 10 m` respecto a antes de guardar y todos los propelentes/etapas se restauran exactos.
- [ ] Dado una nave posada sobre la Luna rotante en `SurfaceState`, Cuando el jugador guarda, adelanta el reloj o recarga con `F9`, Entonces la nave espera a que el colisionador local esté listo y reaparece exactamente sobre el terreno sin enterrarse, deslizarse ni salir despedida por Jolt.
- [ ] Dado una partida activa, Cuando el jugador pulsa `F5`, Entonces el guardado atómico en disco finaliza en `< 500 ms` sin congelar el framerate y muestra confirmación en pantalla.
- [ ] Dado un archivo de guardado JSON truncado o con `schemaVersion` desconocida, Cuando el jugador intenta cargarlo, Entonces la UI muestra un mensaje de error comprensible en español sin crashear el juego ni corromper la sesión activa.

##### Verificación QA
Pruebas de `F5`/`F9` en los 5 estados (rampa, ascenso, LEO, TLI `< 10 m`, superficie rotante) y pruebas de corrupción de JSON durante `QA-004`.

##### Referencias
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 2.2 #8: Persistencia JSON v1)`
- `docs/backlog/SPRINT_0_DETALLADO.md (Sección 5.1: OrbitalState vs SurfaceState)`

---

<a id="qa-004"></a>
#### [QA-004] QA Sprint 3: Pruebas de Time Warp 100.000x, eclipses, recarga AssemblyLoadContext y corrupción de saves

| Campo | Valor |
| :--- | :--- |
| **ID** | `QA-004` |
| **Tipo** | QA Task |
| **Épica** | EP-02 — Simulación Orbital y Vuelo Completo Tierra–Luna Procedural |
| **Feature** | FEAT-06 — Integración RK4/RK45, Time Warp Sin Tunneling y Guardado de Misiones |
| **Milestone / Sprint** | `M1A` / Sprint 3 |
| **Prioridad / Estado** | `P0` / `Backlog` |
| **Estimación / SP** | `10 h` / `3 SP` |
| **Dependencias** | `TECH-013`, `US-005`, `US-006` |
| **Labels** | `P0-critico`, `tipo:qa`, `fase-1a`, `area:qa`, `area:orbital`, `area:persistencia` |

##### Contexto de Negocio y Técnico
Sprint 3 (`FEAT-06`) habilita la columna vertebral temporal del simulador: integradores `RK4`/`RK45`, `Time Warp` a `100.000×`, eclipses/boil-off analíticos y guardado/carga `F5`/`F9`. Fallos en esta capa son de severidad `P0` (pérdida de partidas, *tunneling* de la Luna o bloqueos de recarga de ensamblados en Godot 4). `QA-004` somete estos cuatro subsistemas a pruebas de estrés sistemáticas antes de construir la instrumentación `Navball`/`MapView` en Sprint 4.

##### Especificación Detallada
Ejecutar la auditoría formal de Sprint 3 cubriendo `TECH-012`, `TECH-013`, `US-005` y `US-006`.

### Matriz de Casos de Prueba (`QA-004`)
| ID | Área | Escenario / Entrada | Herramienta | Umbral / Resultado Esperado |
| :--- | :--- | :--- | :--- | :--- |
| **TC-01** | RK4 | Quemado $m(t)$, arrastre cuadrático, reentrada `> 6 g` con sub-pasos | `Rk4IntegratorTests` (`xUnit`) | Error `< 10^{-6}` Tsiolkovski, `< 0,05 %` vel. terminal, `0 B` heap |
| **TC-02** | RK45 + ALC | Predicción TLI continua + 5 recargas/recompilaciones C# en editor Godot 4.7.2 | `Rk45PredictorTests` + Editor Godot | Latencia `< 50 ms`, $t_b$ `< 0,5 %`, **`0` errores `AssemblyLoadContext`** |
| **TC-03** | Estrés SOI 100.000× | 10 trayectorias TLI variadas (coplanares, inclinadas `±5°`, rasantes de borde SOI) a `100.000×` | `UniversalKeplerAndSoiTests` + escena Godot | **10/10** cruces detectados `< 0,1 s`, **`0` tunneling**, frenado automático activo |
| **TC-04** | Eclipses / Boil-off | 100 órbitas LEO bajo `10.000×` (`dt > T/10`) vs referencia tick-a-tick de 1 s | `EclipseAndBoiloffTests` (`xUnit`) | Error `< 1,0 %` en energía solar y masa evaporada LH₂/LOX, `0` *aliasing* |
| **TC-05** | Persistencia 5 estados | `F5`/`F9` en: (1) rampa, (2) ascenso, (3) LEO, (4) TLI, (5) posado en Luna rotante | `MissionSaveLoadCoordinator` en Godot | Desvío perilunio TLI `< 10 m`, tiempo `< 500 ms`, `0` enterramiento/explosión Jolt |
| **TC-06** | Corrupción JSON | Carga de 3 saves manipulados: JSON truncado, `NaN` inyectado, `schemaVersion=99` | Escena Godot + `PersistenceV1Tests` | Mensaje de error controlado en español, `0` crashes, sesión estable |
| **TC-07** | Regresión M0–S2 | `dotnet test` completo + verificación rápida `SwitchStabilityTest` | CLI + Godot | 100 % verde `< 1 s`, `0` regresiones |

### Plantilla de Evidencia QA (`docs/qa/QA-004_report.md`)
- Commit hash, tabla Pass/Fail `TC-01`..`TC-07`, tabla detallada de las 10 trayectorias SOI `100.000×`, tabla de los 5 estados de `F5`/`F9`, log de 5 recargas de `AssemblyLoadContext` y estado de bugs (`0` `P0`/`P1`).

##### Plan de Implementación
1. Correr toda la suite `dotnet test` verificando `TC-01`, `TC-04`, `TC-07` y los tests unitarios de `TC-02`/`TC-03` en `< 1 s`.
2. Ejecutar en el editor de Godot 4.7.2 la prueba de 5 recargas/recompilaciones consecutivas tras disparar predicciones RK45 (`TC-02`).
3. Ejecutar las 10 trayectorias TLI a `100.000×` (`TC-03`) confirmando frenado automático y cero *tunneling*.
4. Ejecutar los 5 estados de `F5`/`F9` (`TC-05`) y los 3 archivos corruptos (`TC-06`), documentando todas las evidencias en `docs/qa/QA-004_report.md`.

##### Alcance
- **Qué entra (In Scope):**
  - Auditoría completa de `TECH-012`, `TECH-013`, `US-005` y `US-006` (`TC-01`..`TC-07`).
  - Pruebas de estrés de SOI a `100.000×`, `AssemblyLoadContext` y corrupción de guardados.
  - Reporte `docs/qa/QA-004_report.md`.
- **Qué queda fuera (Out of Scope):**
  - Prueba E2E de viaje completo Tierra–Luna–Tierra con `MapView`/`Navball3D` (`QA-005`).

##### Entregables
- `docs/qa/QA-004_report.md` con tabla de 10 casos SOI, 5 estados de guardado y evidencia de 5 recargas ALC

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Probar SOI solo en una transferencia Hohmann coplanar ideal y dejar sin detectar *tunneling* en encuentros rasantes. | Incluir obligatoriamente al menos 3 encuentros rasantes (impacto cercano al 85–95 % del radio SOI) e inclinaciones `±5°` dentro de los 10 casos de `TC-03`. |
| Probar el *boil-off* y los eclipses solo en órbita polar sin eclipses, dejando sin verificar el algoritmo analítico de cono de sombra. | Ejecutar `TC-04` explícitamente en una órbita LEO ecuatorial con `~35 %` de arco en sombra terrestre comparando contra integración tick-a-tick de 1 s. |

##### Criterios de Aceptación
- [ ] Las 10 trayectorias TLI de `TC-03` (incluyendo encuentros inclinados y rasantes) a `100.000×` detectan la SOI lunar con `0` casos de *tunneling* y frenado automático operativo.
- [ ] Las 5 recargas de `F5`/`F9` (`rampa`, `ascenso`, `LEO`, `TLI`, `superficie lunar rotante`) cumplen `< 10 m` en perilunio, `< 500 ms` y `0` explosiones o enterramientos en Jolt.
- [ ] Las 5 recargas consecutivas de `AssemblyLoadContext` en Godot 4.7.2 tras correr `AsyncManeuverPredictor` completan con `0` errores.
- [ ] Los 3 archivos corruptos se manejan sin crash y `docs/qa/QA-004_report.md` cierra con `0` bugs `P0`/`P1` abiertos.

##### Verificación QA
Auto-verificado mediante evidencias adjuntas en `docs/qa/QA-004_report.md` y log de `dotnet test`.

##### Referencias
- `docs/backlog/DOR_Y_DOD.md (Sección 5: Nivel 4 de QA)`
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 2.2 #3 y #8)`

---

<a id="us-007"></a>
#### [US-007] Navegar con un Navball 3D (100 % C#) con vectores orbitales y conmutador Superficie/Órbita/Objetivo

| Campo | Valor |
| :--- | :--- |
| **ID** | `US-007` |
| **Tipo** | User Story |
| **Épica** | EP-02 — Simulación Orbital y Vuelo Completo Tierra–Luna Procedural |
| **Feature** | FEAT-07 — Instrumentación de Vuelo 100 % C# (Navball, MapView, Maniobras) y Go/No-Go #2 |
| **Milestone / Sprint** | `M1A` / Sprint 4 |
| **Prioridad / Estado** | `P0` / `Backlog` |
| **Estimación / SP** | `24 h` / `5 SP` |
| **Dependencias** | `US-004` |
| **Labels** | `P0-critico`, `tipo:user-story`, `fase-1a`, `area:ui-hud` |

##### Contexto de Negocio y Técnico
En vuelo espacial 3D nadie puede pilotar a ojo: el jugador necesita un instrumento aeroespacial canónico que traduzca cuaterniones de actitud y vectores de velocidad 64-bit en orientación intuitiva inmediata. Al implementarlo 100 % en C# (`ADR-001`), se elimina toda conversión `Variant` desde GDScript y se mantiene sincronía exacta con `AttitudeControlSystem` (`US-004`) y los futuros nodos de maniobra (`US-008`). `US-007` entrega el `Navball3D` de `FEAT-07`.

##### Historia de Usuario
- **Como** piloto espacial
- **Quiero** contar con un Navball 3D claro con todos los vectores orbitales y referencia conmutable
- **Para** pueda orientar mi cohete con precisión milimétrica tanto en el despegue como en quemados orbitales y alunizajes

##### Especificación Detallada
Construir el instrumento **`Navball3D`** 100 % en C# (`src/GodotGame/FlightUI/Navball3DController.cs`) renderizado dentro de un `SubViewport` dedicado con esfera texturizada de horizonte artificial (hemisferio celeste azul / suelo marrón, retícula de pitch cada `10°` y rumbos `0°–360°` Norte/Este/Sur/Oeste) y marcadores direccionales proyectados.

### Flujo del usuario y funcionalidad exacta
1. **Orientación en tiempo real sin bloqueo de gimbal:** la esfera 3D rota usando directamente el cuaternión relativo entre la actitud de la nave y el marco local topocéntrico **ENU/NED** (definido por la normal radial del planeta y el eje de rotación Norte), garantizando continuidad suave incluso pasando exactamente por el cenit (`+90°`) o nadir (`-90°`).
2. **Marcadores direccionales proyectados desde `SimCore`:**
   - **Prógrado** (verde) y **Retrógrado** (verde con cruz).
   - **Normal** (magenta) y **Antinormal** (magenta).
   - **Radial Afuera** y **Radial Adentro** (cian).
   - **Objetivo** (amarillo/rosa, preparado para Luna/próximo Docking) y **Maniobra** (azul, activo cuando existe nodo en `US-008`).
   - Ocultamiento limpio cuando el vector cae en el hemisferio posterior (`dot < 0`), mostrando flecha direccional en el borde del Navball apuntando hacia el marcador de Maniobra si está fuera de vista.
3. **Conmutador de velocidad de referencia (`Superficie` / `Órbita` / `Objetivo`):** botón clicable en la parte superior del Navball (y cambio automático inteligente al cruzar altitud atmosférica media, sobreescribible por el jugador) que cambia inmediatamente el valor numérico de velocidad (m/s) y recalcula la posición de Prógrado/Retrógrado.
4. **Indicadores acoplados:** barra de acelerador (`0–100 %`), barra de aceleración G, botones de modo SAS (`US-004`) y estado RCS.

##### Plan de Implementación
1. Implementar `src/SimCore/Navigation/NavballFrameCalculator.cs` calculando la base ortonormal topocéntrica (Up, North, East), rotación relativa en cuaternión y direcciones unitarias de todos los marcadores para los modos `Surface`, `Orbit` y `Target` con tests `xUnit`.
2. Crear textura limpia de esfera Navball (`1024×512` con línea de horizonte, marcas de pitch y rumbos) y escena `src/GodotGame/FlightUI/Navball3D.tscn` basada en `SubViewportContainer` + `SubViewport` + `Camera3D` ortográfica + esfera 3D + retícula fija central.
3. Implementar `src/GodotGame/FlightUI/Navball3DController.cs` (100 % C#, cero asignaciones por frame) actualizando la esfera, visibilidad/proyección de los 8 marcadores, indicador fuera-de-vista de Maniobra y conmutador `Superficie`/`Órbita`/`Objetivo`.
4. Integrar el `Navball3D` en el HUD de vuelo y validar precisión angular (`< 0,5°`) contra los vectores de `SimCore` en despegue, giro gravitatorio, órbita polar y alunizaje.

##### Alcance
- **Qué entra (In Scope):**
  - `NavballFrameCalculator` puro en `SimCore` (con tests `xUnit`).
  - Escena `Navball3D.tscn` (`SubViewport`) y controlador 100 % C#.
  - Los 8 marcadores orbitales/maniobra con ocultamiento en cara posterior y flecha guía para Maniobra.
  - Conmutador `Superficie` / `Órbita` / `Objetivo` con recálculo instantáneo.
- **Qué queda fuera (Out of Scope):**
  - Cálculo interactivo de *closest approach* para Docking (Capítulo 2 `EPIC-001`; en Cap. 1 `Objetivo` permite apuntar a la Luna/sitio polar).
  - Interfaz de arrastrar nodos de maniobra en el mapa orbital (cubierta en `US-008`).

##### Entregables
- `src/SimCore/Navigation/NavballFrameCalculator.cs` y `src/SimCore.Tests/NavballFrameTests.cs`
- `src/GodotGame/FlightUI/Navball3D.tscn` y `Navball3DController.cs`
- Textura de esfera Navball en `src/GodotGame/Assets/UI/`

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Gimbal lock o inversión brusca de la esfera al despegar verticalmente (`pitch = +90°`) o sobrevolar el Polo Sur lunar (`lat = -90°`). | Operar íntegramente con cuaterniones y usar una convención polar determinista cuando $|\text{lat}| > 89{,}9^\circ$, verificada con test unitario exacto en `lat = -90°`. |
| Consumo excesivo de GPU si el `SubViewport` del Navball renderiza MSAA 8× a resolución innecesaria. | Fijar tamaño del `SubViewport` en `256×256` o `320×320` con `MSAA 2×` y renderizado ligero sin sombras ni post-proceso. |

##### Criterios de Aceptación
- [ ] Dado una nave maniobrando en atmósfera, órbita o pasando por el cenit (`+90°`) y el Polo Sur lunar (`-90°`), Cuando rota en cabeceo, guiñada o alabeo, Entonces la esfera del `Navball3D` refleja su actitud en tiempo real con error `< 0,5°` y sin bloqueo de gimbal ni inversión brusca.
- [ ] Dado una nave en órbita alrededor de la Tierra o la Luna, Cuando el jugador observa los marcadores, Entonces Prógrado, Retrógrado, Normal, Antinormal, Radial y Maniobra coinciden con los vectores de `SimCore` y se ocultan limpiamente al pasar a la cara posterior (mostrando flecha guía si Maniobra queda atrás).
- [ ] Dado el indicador superior del Navball, Cuando el jugador conmuta entre `Superficie`, `Órbita` y `Objetivo`, Entonces la lectura de velocidad y las posiciones de Prógrado/Retrógrado se recalculan instantáneamente en el mismo frame.
- [ ] Dado un vuelo continuo de 5 min con el `Navball3D` activo, Cuando se mide su coste, Entonces no genera asignaciones GC perceptibles ni caídas bajo `60 FPS`.

##### Verificación QA
Tests `xUnit` en `NavballFrameTests` (incluyendo Polo Sur `-90°`) + validación en vuelo y maniobras durante `QA-005`.

##### Referencias
- `Simulador Espacial Realista en Godot.md (Sección 'Instrumentación de interfaz imprescindible: VAB, Navball y nodos de maniobra')`
- `docs/adr/ADR-001 (100 % C# sin frontera GDScript)`

---

<a id="us-008"></a>
#### [US-008] Planificar transferencias Tierra–Luna en MapView 3D con nodos de maniobra interactivos de 6 ejes

| Campo | Valor |
| :--- | :--- |
| **ID** | `US-008` |
| **Tipo** | User Story |
| **Épica** | EP-02 — Simulación Orbital y Vuelo Completo Tierra–Luna Procedural |
| **Feature** | FEAT-07 — Instrumentación de Vuelo 100 % C# (Navball, MapView, Maniobras) y Go/No-Go #2 |
| **Milestone / Sprint** | `M1A` / Sprint 4 |
| **Prioridad / Estado** | `P0` / `Backlog` |
| **Estimación / SP** | `34 h` / `8 SP` |
| **Dependencias** | `TECH-013`, `US-007` |
| **Labels** | `P0-critico`, `tipo:user-story`, `fase-1a`, `area:ui-hud`, `area:orbital` |

##### Contexto de Negocio y Técnico
Alcanzar la Luna por mecánica orbital real exige visualizar la órbita propia, la órbita lunar y las cónicas parcheadas futuras, y poder planificar quemados TLI/LOI/TEI arrastrando 6 ejes antes de gastar un solo kilo de propelente. `US-008` conecta `UniversalKeplerPropagator` (`TECH-006`), `SoiDetectorBrent` (`TECH-006`), `AsyncManeuverPredictor` (`TECH-013`) y `Navball3D` (`US-007`) en el planificador orbital **`MapView 3D`** (`FEAT-07`).

##### Historia de Usuario
- **Como** planificador de misión
- **Quiero** colocar y arrastrar nodos de maniobra de 6 ejes sobre un mapa orbital 3D con cónicas parcheadas
- **Para** pueda calcular visualmente mi inyección translunar y captura lunar antes de encender el motor

##### Especificación Detallada
Implementar en `src/GodotGame/FlightUI/MapView/` el mapa orbital 3D interactivo 100 % C# con conmutación instantánea (`M`), renderizado limpio de cónicas parcheadas Tierra–Luna y gizmo interactivo de **nodos de maniobra de 6 ejes**.

### Flujo del usuario paso a paso
1. **Apertura y cámara de `MapView` (`M`):** cambia suavemente a cámara orbital en espacio escalado enfocable sobre la Nave, la Tierra o la Luna (`Tab` / doble clic), con zoom logarítmico (`rueda`) y rotación libre (`clic derecho`). Aplica un segundo origen flotante centrado en el cuerpo enfocado para que las líneas orbitales jamás tiemblen en `float32`.
2. **Cónicas parcheadas y marcadores orbitales:** dibuja con líneas nítidas sin Z-fighting (mesh ribbon o shader de ancho constante en pantalla): órbita actual (azul), trayectoria post-maniobra (punteada naranja), trayectoria dentro de la SOI lunar tras encuentro (violeta/magenta), marcadores interactivos de **Apoapsis (Ap)**, **Periapsis (Pe)**, **Entrada/Salida SOI**, **Nodos Ascendente/Descendente (AN/DN)** y posición futura de la Luna en el instante del encuentro.
3. **Creación y ajuste de nodos de maniobra:**
   - Clic sobre cualquier punto de la órbita activa → raycast analítico al punto más cercano de la polilínea → aparece menú *Crear Nodo de Maniobra*.
   - Gizmo 3D con los **6 ejes** (`+Prógrado`, `-Retrógrado`, `+Normal`, `-Antinormal`, `+Radial Afuera`, `-Radial Adentro`), más ajuste fino con rueda del ratón o botones `+1 / -1 m/s` y arrastre del nodo a lo largo de la órbita (`epoch`).
   - Mientras se arrastra, `AsyncManeuverPredictor` (`TECH-013`) actualiza en `< 50 ms` la órbita resultante y muestra en vivo si se intersecta la SOI lunar, el perilunio predicho y el $\Delta v$ requerido vs disponible.
4. **Ejecución en vista de vuelo:** al volver a vista de vuelo (`M`), el HUD muestra junto al `Navball3D`: marcador de Maniobra, barra de $\Delta v$ restante, duración estimada del quemado $t_b$, **cuenta atrás centrada en $T - t_b/2$** (`"Encender en T-00:42"`) y botón de eliminar nodo al completar (`\Delta v < 0,5 m/s`).

##### Plan de Implementación
1. Implementar `src/GodotGame/FlightUI/MapView/PatchedConicsRenderer.cs` muestreando `UniversalKeplerPropagator` con mayor densidad cerca del periapsis y dibujando líneas orbitales en espacio escalado con origen flotante de cámara.
2. Implementar `src/GodotGame/FlightUI/MapView/MapViewCameraController.cs` (foco en Nave/Tierra/Luna, zoom logarítmico, raycast sobre segmentos orbitales) y marcadores 2D proyectados (Ap, Pe, SOI Entry/Exit, AN/DN) con tooltips de altitud y tiempo restante.
3. Implementar `src/GodotGame/FlightUI/MapView/ManeuverNodeGizmo.cs` con los 6 manejadores arrastrables, desplazamiento temporal sobre la órbita, conexión en tiempo real con `AsyncManeuverPredictor` (`TECH-013`) y sincronización directa con `Navball3D` y el contador $T - t_b/2$.
4. Probar el flujo completo en escala `1:5`: planificar una inyección translunar (TLI) desde LEO hasta visualizar la hipérbola de encuentro lunar, luego un nodo LOI en perilunio hasta órbita lunar circular, y un nodo TEI de regreso al corredor atmosférico terrestre.

##### Alcance
- **Qué entra (In Scope):**
  - Vista `MapView` 3D con cámara enfocable en Nave/Tierra/Luna y origen flotante de mapa.
  - Renderizado de cónicas parcheadas Tierra–Luna (órbita actual + post-maniobra + segmento hiperbólico en SOI lunar) y marcadores Ap/Pe/SOI/AN/DN.
  - Nodos de maniobra interactivos de 6 ejes con actualización asíncrona `< 50 ms`.
  - Integración con `Navball3D`, $\Delta v$ restante y cuenta atrás centrada en $T - t_b/2$.
- **Qué queda fuera (Out of Scope):**
  - Múltiples nodos encadenados simultáneos mayores a 2 (basta 1–2 nodos claros para Cap. 1).
  - Planificador automático de ventanas de transferencia tipo *MechJeb* (el jugador calcula y arrastra manualmente).
  - Visualización de otros planetas fuera del sistema Tierra–Luna.

##### Entregables
- `src/GodotGame/FlightUI/MapView/MapViewController.cs` y `MapViewCameraController.cs`
- `src/GodotGame/FlightUI/MapView/PatchedConicsRenderer.cs`
- `src/GodotGame/FlightUI/MapView/ManeuverNodeGizmo.cs`
- Widget de cuenta atrás $T - t_b/2$ y barra $\Delta v$ en `src/GodotGame/FlightUI/`

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Temblor visual de las órbitas en `MapView` al hacer zoom sobre la Luna a `76.880 km` (1:5) o `384.400 km` (1:1). | Aplicar el patrón de segundo origen flotante documentado en `Simulador Espacial Realista en Godot.md`: centrar el origen del mapa en el cuerpo actualmente enfocado antes de escalar a `float32`. |
| Sensibilidad excesiva al arrastrar el eje Prógrado dificultando ajustar el perilunio a unos pocos kilómetros. | Escalar la sensibilidad del arrastre de forma no lineal (cuadrática) y proveer ajuste fino con rueda del ratón sobre cada manejador (`±0,5 m/s`). |

##### Criterios de Aceptación
- [ ] Dado una nave en LEO alrededor de la Tierra, Cuando el jugador abre `MapView` (`M`), Entonces visualiza su órbita, la órbita lunar y los marcadores de Ap/Pe con `0` Z-fighting ni temblor al enfocar Tierra o Luna.
- [ ] Dado un clic sobre la órbita en `MapView`, Cuando el jugador crea un nodo de maniobra y arrastra cualquiera de los 6 ejes (o usa ajuste fino con rueda), Entonces la trayectoria post-maniobra y el encuentro hiperbólico dentro de la SOI lunar se actualizan en `< 50 ms` manteniendo `>= 60 FPS`.
- [ ] Dado un nodo de maniobra activo, Cuando el jugador regresa a vista de vuelo (`M`), Entonces el `Navball3D` muestra el marcador de Maniobra, la barra de $\Delta v$ restante y la cuenta atrás exacta centrada en $T - t_b/2$.
- [ ] Dado un nodo cuyo $\Delta v$ requerido excede el $\Delta v$ disponible en las etapas restantes, Cuando se muestra en el HUD, Entonces advierte visualmente el déficit de combustible sin bloquear la planificación.

##### Verificación QA
Prueba E2E de planificación y ejecución real de TLI + captura LOI + retorno TEI en `QA-005`.

##### Referencias
- `Simulador Espacial Realista en Godot.md (Secciones 'Espacio Escalado' e 'Instrumentación de interfaz imprescindible')`
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 3: UI e Instrumentación 100% C#)`

---

<a id="us-009"></a>
#### [US-009] Recibir telemetría y alertas de ingeniería en vivo volando 3 naves JSON de referencia

| Campo | Valor |
| :--- | :--- |
| **ID** | `US-009` |
| **Tipo** | User Story |
| **Épica** | EP-02 — Simulación Orbital y Vuelo Completo Tierra–Luna Procedural |
| **Feature** | FEAT-07 — Instrumentación de Vuelo 100 % C# (Navball, MapView, Maniobras) y Go/No-Go #2 |
| **Milestone / Sprint** | `M1A` / Sprint 4 |
| **Prioridad / Estado** | `P1` / `Backlog` |
| **Estimación / SP** | `20 h` / `5 SP` |
| **Dependencias** | `US-003`, `US-007`, `US-008` |
| **Labels** | `P1-alto`, `tipo:user-story`, `fase-1a`, `area:ui-hud` |

##### Contexto de Negocio y Técnico
Antes de pasar `GATE-02` y gastar 500+ horas en el editor VAB y el arte 3D, el equipo debe poder volar y evaluar el ciclo completo Tierra–Luna–Tierra con instrumentación legible y 3 vehículos reales representativos cargados desde JSON. Si las alertas físicas (Summerfield, Max-Q, TPS, batería) solo existen en logs de consola, el jugador no aprende por qué falló. `US-009` cierra el bucle de información de vuelo y entrega las 3 naves JSON de referencia de `FEAT-07`.

##### Historia de Usuario
- **Como** jugador
- **Quiero** ver telemetría clara y alertas comprensibles de ingeniería mientras vuelo naves de prueba
- **Para** entienda en todo momento qué está pasando físicamente con mi cohete y pueda validar el viaje completo a la Luna

##### Especificación Detallada
Implementar el **`TelemetryHUD`** profesional 100 % C# con panel de alertas de ingeniería en español y diseñar/calibrar los **3 archivos JSON de naves de referencia** (escala `1:5` calibrada) listos para validar `QA-005` y `GATE-02`.

### 1. `TelemetryHUD` sin basura GC (`src/GodotGame/FlightUI/TelemetryHUD.cs`)
- **Lecturas principales:** Altitud `ASL` y `AGL` (con cambio automático `m`/`km`), Velocidad vertical (`m/s`), Mach, Presión dinámica $q$ (`kPa`), $\Delta v$ de etapa actual y total (`m/s`), `TWR` local, flujo térmico Sutton-Graves (`W/cm²`), temperatura TPS (`K`) y porcentaje de ablativo restante, batería (`Wh`), propelentes de etapa y lista de *staging*.
- **Sistema de Alertas de Ingeniería (`EngineeringAlertBus`):** banner priorizado (INFO / ADVERTENCIA / CRÍTICO) con explicación física concisa y accionable:
  - `MAX_Q_HIGH`: *"Presión dinámica alta — reducí acelerador y mantené α < 5°."*
  - `SUMMERFIELD_RISK`: *"Sobreexpansión de tobera (Pe < 0,35 Pa) — riesgo de cargas laterales; usá motor de nivel del mar."*
  - `TPS_CRITICAL`: *"Flujo térmico crítico — orientá el escudo hacia Retrógrado o revisá tipo de TPS."*
  - `RW_SATURATED`, `LOW_BATTERY`, `LOW_RCS`, `SOI_APPROACH`.
- **Disciplina GC:** formateo mediante `Span<char>` / `TryFormat` / `StringBuilder` reutilizable y actualización a `15–20 Hz` (solo mutando `Label.Text` si el valor visible cambió), evitando asignaciones por frame.

### 2. Las 3 Naves JSON de Referencia (`src/GodotGame/Data/Crafts/`)
1. **`craft_leo_2stage.json` (Cohete LEO 2 Etapas):** Acero 301 / Al 2219 + Kerolox + cápsula `LI-900` + paracaídas; $\Delta v$ calibrado para LEO `1:5` + desorbitado (~`5.000 m/s` prácticos).
2. **`craft_lunar_probe_3stage.json` (Sonda Lunar 3 Etapas):** Al 2219 + Kerolox (S1/S2) + Hydrolox (S3) + cofia + sonda ligera; diseñado para TLI + captura LLO + alunizaje no tripulado (ida).
3. **`craft_lunar_direct_4stage.json` (Ascenso Directo Lunar 4 Etapas):** S1/S2 Kerolox (Al 2219/Al-Li 2195), S3 TLI/LOI Hydrolox (Al-Li 2195), S4 Módulo de Alunizaje/Retorno + cápsula tripulada con escudo **`Avcoat`** y paracaídas; $\Delta v$ calibrado con margen `8–12 %` para completar **Tierra → LEO → TLI → LLO → Alunizaje → Despegue Lunar → TEI → Reentrada → Paracaídas**.

##### Plan de Implementación
1. Implementar `src/GodotGame/FlightUI/EngineeringAlertBus.cs` y `TelemetryHUD.cs` usando buffers reutilizables (`StringBuilder`/caching de texto) para garantizar asignaciones mínimas en vuelo.
2. Añadir un menú selector simple de naves prearmadas (`CraftSelectorOverlay.cs`) que enumere los JSON de `src/GodotGame/Data/Crafts/` y permita lanzar directamente a plataforma.
3. Diseñar, calibrar y validar con tests `xUnit` (usando `SimRulesConfig` `1:5` y `TsiolkovskiCalc`) los 3 archivos `craft_leo_2stage.json`, `craft_lunar_probe_3stage.json` y `craft_lunar_direct_4stage.json`.
4. Volar las 3 naves comprobando que cada alerta física se dispara en condiciones reales (ej. encender etapa 2 en plataforma dispara `SUMMERFIELD_RISK`) y perfilar el HUD en Visual Studio 2026 Diagnostic Tools durante 5 min.

##### Alcance
- **Qué entra (In Scope):**
  - `TelemetryHUD` 100 % C# con lecturas aeroespaciales completas y bus de alertas físicas legibles.
  - Selector rápido de naves JSON de Fase 1A.
  - Los 3 planos JSON calibrados en `1:5` (`craft_leo_2stage.json`, `craft_lunar_probe_3stage.json`, `craft_lunar_direct_4stage.json`) + validación `xUnit`.
- **Qué queda fuera (Out of Scope):**
  - Editor gráfico VAB para modificar estas naves (Fase 2 `US-012`).
  - Pantalla post-fallo con botón *Revertir 1 clic* de campaña (Fase 2 `US-021`).
  - Texturas/iconografía comercial final de UI (pulido en Fase 2).

##### Entregables
- `src/GodotGame/FlightUI/TelemetryHUD.cs`, `EngineeringAlertBus.cs`, `CraftSelectorOverlay.cs`
- `src/GodotGame/Data/Crafts/craft_leo_2stage.json`
- `src/GodotGame/Data/Crafts/craft_lunar_probe_3stage.json`
- `src/GodotGame/Data/Crafts/craft_lunar_direct_4stage.json`
- Tests de validación de presupuestos $\Delta v$/TWR de las 3 naves en `SimCore.Tests`

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Concatenación de strings con `$"..."` cada frame en 15 etiquetas del HUD generando cientos de KB/s de basura Gen0. | Actualizar el HUD a `15 Hz` usando caché de valores redondeados y buffers preasignados, verificado con profiler VS 2026 en `QA-005`. |
| Nave de Ascenso Directo mal dimensionada que se quede sin combustible al regresar de la Luna en `QA-005`. | Validar analíticamente el presupuesto $\Delta v$ y TWR de las 4 etapas de `craft_lunar_direct_4stage.json` en `SimCore.Tests` con `>= 8 %` de margen sobre el presupuesto `1:5`. |

##### Criterios de Aceptación
- [ ] Dado cualquier vuelo activo en Godot, Cuando ocurren eventos de Max-Q elevado, sobreexpansión Summerfield ($P_e < 0{,}35\,P_a$), calentamiento crítico TPS o baja batería/saturación RW, Entonces `TelemetryHUD` despliega alertas claras en español explicando la causa física exacta.
- [ ] Dado el selector de naves JSON de Fase 1A, Cuando el jugador elige `craft_leo_2stage.json`, `craft_lunar_probe_3stage.json` o `craft_lunar_direct_4stage.json`, Entonces cada vehículo instancia sin warnings Jolt y posee `TWR > 1,2` en rampa y margen positivo de $\Delta v$ en `1:5` para su misión asignada.
- [ ] Dado un vuelo continuo de 5 minutos con `TelemetryHUD` visible, Cuando se perfila con Visual Studio 2026 Diagnostic Tools, Entonces el HUD no produce pausas GC Gen2 ni asignaciones excesivas por frame.
- [ ] Dado los valores mostrados en el HUD (altitud, velocidad, Mach, $q$, $\Delta v$, flujo térmico), Cuando se contrastan contra el estado interno de `SimCore`, Entonces coinciden exactamente sin desfasajes de unidades.

##### Verificación QA
Validación de las 3 naves JSON, disparo de alertas y perfilado de memoria del HUD durante la misión E2E de `QA-005`.

##### Referencias
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 2.2 #9: Ascenso Directo y Sección 4: Fase 1A)`
- `docs/backlog/SPRINT_0_DETALLADO.md (Sección 5.2: Esquema CraftDefinitionV1)`

---

<a id="qa-005"></a>
#### [QA-005] QA Sprint 4: Prueba E2E completa Tierra -> Luna Procedural -> Tierra y auditoría de recursos

| Campo | Valor |
| :--- | :--- |
| **ID** | `QA-005` |
| **Tipo** | QA Task |
| **Épica** | EP-02 — Simulación Orbital y Vuelo Completo Tierra–Luna Procedural |
| **Feature** | FEAT-07 — Instrumentación de Vuelo 100 % C# (Navball, MapView, Maniobras) y Go/No-Go #2 |
| **Milestone / Sprint** | `M1A` / Sprint 4 |
| **Prioridad / Estado** | `P0` / `Backlog` |
| **Estimación / SP** | `14 h` / `5 SP` |
| **Dependencias** | `US-009` |
| **Labels** | `P0-critico`, `tipo:qa`, `fase-1a`, `area:qa`, `area:ui-hud` |

##### Contexto de Negocio y Técnico
Al concluir Sprint 4 (`FEAT-07`), el proyecto alcanza el hito crítico de la Fase 1A (`M1A`): por primera vez todos los sistemas del simulador orbital se ensamblan para ejecutar un viaje completo de punta a punta **Tierra → Luna Procedural → Tierra** sin trucos de depuración. `QA-005` ejecuta esa misión E2E completa y audita recursos reales (VRAM `< 4,5 GB`, RAM `< 4,0 GB`, `>= 60 FPS`) como evidencia obligatoria de entrada a `GATE-02`.

##### Especificación Detallada
Ejecutar la prueba integral de punta a punta (E2E) de `M1A` utilizando las 3 naves JSON de `US-009`, `Navball3D`, `MapView`, `TimeWarpManager` y `MissionSaveLoadCoordinator` en la PC objetivo (RTX 3050 6 GB / 16 GB RAM).

### Matriz de Casos de Prueba E2E (`QA-005`)
| ID | Fase de Misión | Escenario / Acción | Herramienta | Umbral / Resultado Esperado |
| :--- | :--- | :--- | :--- | :--- |
| **TC-01** | Despegue → LEO | Volar `craft_lunar_direct_4stage.json` con giro gravitatorio, staging supersónico y ojo de cofia | Godot 4.7.2 + HUD | `0` wobble, `0` jitter *Krakensbane*, inserción LEO estable, alertas coherentes |
| **TC-02** | Planificación TLI | Abrir `MapView`, crear nodo de 6 ejes, arrastrar hasta encuentro SOI lunar, ejecutar quemado en $T - t_b/2$ | `MapView` + `Navball3D` | Predicción `< 50 ms`, coincidencia con quemado real, `0` Z-fighting |
| **TC-03** | Tránsito y SOI | Acelerar a `100.000×` hacia la Luna + quicksave `F5` / `F9` a mitad de tránsito | `TimeWarpManager` + `Persistence` | Frenado automático en SOI sin *tunneling*, recarga `< 10 m` en perilunio |
| **TC-04** | Captura y Alunizaje | Nodo LOI a LLO circular → descenso propulsado sobre Luna procedural → aterrizaje estable (`Grounded_Clamped`) | `PlanetQuadtreeLOD` + Jolt | Picos BVH `< 4 ms`, `0` skirts, aterrizaje suave sin rebotes ni hundimiento |
| **TC-05** | Retorno y Reentrada | Despegue lunar → LLO → nodo TEI → Time Warp retorno → reentrada escudo-adelante (`Avcoat`) → paracaídas | `AeroPropEngine` + `SuttonGraves` | Estabilidad pasiva $\alpha \approx 180^\circ$, ablativo protege cápsula, amerizaje/aterrizaje sano |
| **TC-06** | Presupuesto Hardware | Medición continua durante toda la misión E2E (rampa, LEO, TLI, alunizaje, reentrada) | RenderDoc + VS 2026 + Monitor | **VRAM `< 4,5 GB`**, **RAM `< 4,0 GB`**, **`>= 60 FPS`**, `0` pausas GC Gen2 |
| **TC-07** | Naves extra + Regresión | Volar `craft_leo_2stage.json` (LEO + `LI-900`) y `craft_lunar_probe_3stage.json` + `dotnet test` | Godot + CLI | Ambas completan su misión, `SimCore.Tests` 100 % verde `< 1 s` |

### Plantilla de Evidencia QA (`docs/qa/QA-005_report.md`)
- Commit hash, tabla Pass/Fail `TC-01`..`TC-07`, log cronológico de la misión redonda Tierra→Luna→Tierra (tiempos, $\Delta v$ consumido, masa final), capturas RenderDoc/FPS/VRAM/RAM y cierre con `0` bugs `P0`/`P1`.

##### Plan de Implementación
1. Ejecutar regresión completa `dotnet test` y validar que las 3 naves JSON pasan sus checks unitarios (`TC-07`).
2. Ejecutar de principio a fin la misión redonda Tierra → Luna Procedural → Tierra con `craft_lunar_direct_4stage.json` sin usar comandos debug (`TC-01`..`TC-05`), grabando métricas clave de cada fase.
3. Medir en paralelo VRAM (RenderDoc / GPU dedicada), RAM del proceso, FPS (`p99`) y pausas GC en VS 2026 (`TC-06`).
4. Volar `craft_leo_2stage.json` y `craft_lunar_probe_3stage.json` (`TC-07`), registrar defectos, re-verificar fixes y publicar `docs/qa/QA-005_report.md`.

##### Alcance
- **Qué entra (In Scope):**
  - Misión E2E completa Tierra → Luna Procedural → Tierra sin cheats ni atajos.
  - Auditoría integral de VRAM (`< 4,5 GB`), RAM (`< 4,0 GB`), FPS (`>= 60`) y GC Gen2 (`0`).
  - Validación de `Navball3D`, `MapView`, `TelemetryHUD` y las 3 naves JSON.
- **Qué queda fuera (Out of Scope):**
  - Terreno polar real LRO LOLA y *Horizon-Map* (Fase 1B `QA-006`).
  - Editor VAB (Fase 2 `QA-007`).

##### Entregables
- `docs/qa/QA-005_report.md` con crónica completa E2E y matriz `TC-01`..`TC-07`
- Evidencias de rendimiento (VRAM `< 4,5 GB`, RAM `< 4,0 GB`, `>= 60 FPS`, GC Gen2 = `0`)

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Enmascarar bugs de transición orbital usando teletransporte debug para saltar fases largas. | Prohibir estrictamente cualquier cheat o teletransporte en `TC-01`..`TC-05`; la misión debe completarse 100 % con los controles reales del jugador. |
| Medir VRAM únicamente en la rampa de lanzamiento y omitir el pico real al aproximarse a la Luna o durante la reentrada terrestre. | Registrar muestras de VRAM/RAM/FPS en los 5 momentos pico de la misión (`rampa`, `LEO`, `aproximación lunar`, `alunizaje`, `reentrada`) en `QA-005_report.md`. |

##### Criterios de Aceptación
- [ ] La misión redonda completa Tierra → LEO → TLI → SOI → LLO → Alunizaje Procedural → Despegue Lunar → TEI → Reentrada Ablativa → Aterrizaje se completa de inicio a fin con `craft_lunar_direct_4stage.json` sin cheats ni errores de consola.
- [ ] Mediciones en RTX 3050 / 16 GB RAM confirman VRAM `< 4,5 GB`, RAM `< 4,0 GB`, `>= 60 FPS` sostenidos y `0` pausas GC Gen2.
- [ ] `Navball3D`, `MapView` y `TelemetryHUD` mantienen consistencia exacta con `SimCore` y las otras 2 naves JSON completan sus misiones asignadas.
- [ ] `docs/qa/QA-005_report.md` publicado con `0` defectos `P0`/`P1` abiertos.

##### Verificación QA
Auto-verificado mediante registro E2E completo y evidencias de hardware en `docs/qa/QA-005_report.md` como entrada a `GATE-02`.

##### Referencias
- `docs/backlog/DOR_Y_DOD.md (Sección 5: Estrategia de QA)`
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 4: Fase 1A y Go/No-Go #2)`

---

<a id="gate-02"></a>
#### [GATE-02] Gate Go/No-Go #2: evaluación de jugabilidad real del ciclo orbital antes de construir el VAB

| Campo | Valor |
| :--- | :--- |
| **ID** | `GATE-02` |
| **Tipo** | Gate |
| **Épica** | EP-02 — Simulación Orbital y Vuelo Completo Tierra–Luna Procedural |
| **Feature** | FEAT-07 — Instrumentación de Vuelo 100 % C# (Navball, MapView, Maniobras) y Go/No-Go #2 |
| **Milestone / Sprint** | `M1A` / Sprint 4 |
| **Prioridad / Estado** | `P0` / `Backlog` |
| **Estimación / SP** | `12 h` / `3 SP` |
| **Dependencias** | `QA-005` |
| **Labels** | `P0-critico`, `tipo:gate`, `fase-1a`, `area:qa` |

##### Contexto de Negocio y Técnico
A diferencia de `GATE-01` (que valida cimientos técnicos), **`GATE-02` es el filtro de producto y diversión** antes de invertir las `~820 h` restantes en el Polo Sur LOLA (`M1B`), el VAB modular, el arte 3D Blender y la campaña (`M2`). Si volar, planificar órbitas, alunizar y reentrar en escala `1:5` resulta tedioso, confuso o inestable en este punto, debe corregirse ahora cuando iterar es barato. `GATE-02` cierra oficialmente el Milestone `M1A` (`EP-02`).

##### Especificación Detallada
Ejecutar la auditoría técnica y de jugabilidad **`Go/No-Go #2`** evaluando la experiencia real del ciclo completo Tierra–Luna Procedural–Tierra validado en `QA-005`.

### Protocolo Formal de Auditoría `Go/No-Go #2`
1. **Completitud de `M1A`:** verificar en GitHub Projects v2 que los 19 ítems previos de `M1A` (`SPIKE-002`, `TECH-008`..`TECH-013`, `US-002`..`US-009`, `QA-002`..`QA-005`) están en `Done` cumpliendo el 100 % de su DoD.
2. **Evidencias Obligatorias:**
   - Reportes `QA-002_report.md`, `QA-003_report.md`, `QA-004_report.md` y `QA-005_report.md` con `0` bugs `P0`/`P1` abiertos.
   - Métricas consolidadas en RTX 3050 / 16 GB RAM: VRAM `< 4,5 GB`, RAM `< 4,0 GB`, `>= 60 FPS`, picos BVH `< 4 ms`, Rayleigh `< 2 ms`, `0` jitter *Krakensbane*, `0` tunneling SOI.
3. **Sesión estructurada de evaluación de diversión y ritmo (`1:5`):** completar 2 misiones completas evaluando con rúbrica de 1 a 5: (a) duración y tensión del ascenso `1:5` (`~3–4 min`), (b) claridad de `Navball3D` y `MapView` al planificar TLI/LOI, (c) sensación de alunizaje y control de actitud, (d) claridad de alertas de ingeniería y reentrada, y (e) balance de horas reales vs `416 h` planificadas.

### Criterios de Decisión `GO` vs `NO-GO`
- **`GO`:** `QA-002`..`QA-005` aprobadas, presupuesto hardware cumplido, puntuación de jugabilidad `>= 4/5` en los 4 ejes → cierra `M1A` y habilita Sprint 5 (`M1B` LOLA) y luego el VAB (`M2`).
- **`NO-GO` / Iteración:** si algún control orbital, el ritmo `1:5` o la estabilidad física falla (`< 4/5` o defecto `P0`/`P1`) → congelar entrada a `M1B`/`M2` y abrir un sprint corto de ajuste de bucle central antes de re-evaluar.

##### Plan de Implementación
1. Auditar el tablero de `M1A` confirmando estado `Done` de todos los ítems P0/P1 y reportes `QA-002`..`QA-005` cerrados sin bloqueantes.
2. Ejecutar 2 vuelos completos de evaluación de experiencia de juego (LEO + Ascenso Directo Lunar) puntuando la rúbrica de 4 ejes y anotando fricciones de UX para corregir en `M2`.
3. Comparar horas reales acumuladas (`M0 + M1A`) frente a las `550 h` planificadas y re-proyectar fecha realista para `Producto 1.0`.
4. Publicar `docs/gates/GATE-02_decision.md` con veredicto explícito (`GO`/`NO-GO`), cerrar Milestone `M1A` y habilitar `M1B` (Sprint 5) si resulta `GO`.

##### Alcance
- **Qué entra (In Scope):**
  - Auditoría completa de evidencias de `M1A` (`QA-002`..`QA-005`).
  - Evaluación estructurada de jugabilidad, ritmo `1:5` y claridad de instrumentación.
  - Acta formal `docs/gates/GATE-02_decision.md` y re-calibración de cronograma.
- **Qué queda fuera (Out of Scope):**
  - Desarrollo de pipeline LOLA (`M1B`) o código del VAB (`M2`).
  - Reclutamiento de playtesters externos (corresponde a `QA-012` en Sprint 10).

##### Entregables
- `docs/gates/GATE-02_decision.md` (rúbrica de jugabilidad, métricas consolidadas, horas reales vs planificadas y veredicto `GO`/`NO-GO`).
- Cierre formal de Milestone `M1A` en GitHub.

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Avanzar al VAB y arte 3D con un `MapView` incómodo o un ritmo `1:5` aburrido pensando que 'los gráficos lo arreglarán'. | Aplicar la rúbrica estricta de jugabilidad `>= 4/5` en `GATE-02` sobre la geometría caja; si no engancha con cajas, se corrige antes de modelar un solo `.glb`. |
| Evaluar la diversión solo desde la perspectiva del desarrollador sin medir tiempos reales de ejecución de maniobras ni conteo de frustraciones. | Documentar tiempos cronometrados de cada fase (ascenso, TLI, alunizaje, retorno) y fricciones concretas en `GATE-02_decision.md` como insumo directo de UX para Fase 2. |

##### Criterios de Aceptación
- [ ] 100 % de las tareas QA de `M1A` (`QA-002`..`QA-005`) e ítems `P0` están en columna `Done` con `0` defectos `P0`/`P1` abiertos.
- [ ] La evaluación de jugabilidad del ciclo completo Tierra–Luna–Tierra en `1:5` alcanza `>= 4/5` en los 4 ejes (ascenso, navegación orbital, alunizaje, reentrada) o genera acciones concretas de remediación.
- [ ] Presupuesto de hardware consolidado cumple VRAM `< 4,5 GB`, RAM `< 4,0 GB` y `>= 60 FPS` en RTX 3050.
- [ ] `docs/gates/GATE-02_decision.md` registrado en el repositorio con decisión formal `GO`/`NO-GO` y balance de horas reales vs `416 h`.

##### Verificación QA
Revisión formal de `QA-002`..`QA-005` y firma de acta de playtest interno en `docs/gates/GATE-02_decision.md`.

##### Referencias
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 4: Diagrama Go/No-Go #2)`
- `docs/backlog/DOR_Y_DOD.md (Sección 3.2 y 4.2: DoR/DoD para Gate)`

---

### Milestone `M1B` — M1B — Fase 1B: Polo Sur Lunar Real (LRO LOLA + Horizon-Map)

<a id="tech-014"></a>
#### [TECH-014] Pipeline Python 3.12 (rasterio/pyproj/numpy/scipy) para ingestar y escalar DEM LRO LOLA 1:5 en X/Y/Z

| Campo | Valor |
| :--- | :--- |
| **ID** | `TECH-014` |
| **Tipo** | Technical Issue |
| **Épica** | EP-03 — Polo Sur Lunar Real con Datos NASA LRO LOLA y Sombras de Horizonte |
| **Feature** | FEAT-08 — Pipeline Python NASA LRO LOLA 1:5 y Horizon-Map de 8 Acimuts |
| **Milestone / Sprint** | `M1B` / Sprint 5 |
| **Prioridad / Estado** | `P0` / `Backlog` |
| **Estimación / SP** | `28 h` / `8 SP` |
| **Dependencias** | `GATE-02` |
| **Labels** | `P0-critico`, `tipo:tech-issue`, `fase-1b`, `area:terreno-lola` |

##### Contexto de Negocio y Técnico
Tras aprobar `GATE-02` sobre la Luna procedural, la Fase 1B (`M1B` / `FEAT-08`) reemplaza el Polo Sur lunar por topografía real de NASA LRO LOLA (cráter Shackleton y Connecting Ridge C1). Sin embargo, dos trampas clásicas arruinan esta ingesta: (1) comprimir un DEM 1:1 solo horizontalmente 5× convierte pendientes reales de `25°` en muros verticales imposibles de **`66,8°`**, y (2) instalar QGIS (`3+ GB`) introduce un paso manual no reproducible. `TECH-014` automatiza todo el pipeline geodésico en Python 3.12 (`tools/.venv`, ~150 MB) con escalado proporcional 1:5 en X, Y y Z.

##### Especificación Detallada
Construir el pipeline reproducible en Python 3.12 dentro de `tools/lola_pipeline/` usando `rasterio`, `pyproj`, `numpy` y `scipy` (sin QGIS) para descargar/ingestar, reproyectar, escalar 1:5 en los 3 ejes y trocear el DEM Estereográfico Polar de NASA LRO LOLA (`5 m/px` nativos) de la región polar sur (`Shackleton` + `Connecting Ridge C1`).

### 1. Entorno reproducible (`tools/.venv`)
- `tools/requirements.txt` fijando versiones exactas de `rasterio`, `pyproj`, `numpy`, `scipy`, `Pillow`.
- Comando único de setup en PowerShell 5.1: `python -m venv tools\.venv; tools\.venv\Scripts\pip install -r tools\requirements.txt` (todo `tools/raw_data/` y `.venv/` ignorados en `.gitignore`).

### 2. Reproyección y Escalado Proporcional 1:5 (`tools/lola_pipeline/ingest_lola_dem.py`)
- Lee GeoTIFF / IMG Estereográfico Polar Sur lunar (`IAU:30120` / proyección polar sobre esfera $R_{L,1:1} = 1.737.400\text{ m}$).
- Recorta la ventana polar objetivo (`~100×100 km` reales centrados en el Polo Sur / Shackleton `89,9° S` + Connecting Ridge C1 → **`20×20 km` en escala 1:5**).
- **Escalado proporcional X/Y/Z (`1:5`):** divide tanto las coordenadas proyectadas $(X, Y)$ como la elevación $Z$ por $S = 5{,}0$, preservando matemáticamente el gradiente $\nabla Z$ y todas las pendientes en **`±0,5°`**.
- Rellena posibles píxeles `NoData` mediante interpolación controlada (`scipy.ndimage`) y genera:
  - Tiles de altura **PNG/RAW 16-bit sin signo** (`uint16`) normalizados en `[min_elev_m, max_elev_m]` con solapamiento de `1 px` en bordes para filtrado bilineal sin costuras.
  - Manifiesto `src/GodotGame/Data/lola_south_pole_manifest.json` conteniendo `scaleFactor: 5.0`, `moonRadiusScaledMeters: 347480.0`, `boundsMeters`, `minElevationMeters`, `maxElevationMeters`, `pixelSizeMeters`, `tiles[]` y nota explícita de equivalencia geométrica (`torre de 2 m en 1:5 = 10 m en 1:1` para balance futuro de Cap. 2).

### 3. Validación automatizada (`tools/lola_pipeline/test_lola_pipeline.py`)
- Verifica histograma de pendientes antes vs después (`|Δpendiente_p95| <= 0,5°`, `0` paredes artificiales de `66,8°`), ausencia de `NaN`/`NoData` y exactitud de cuantización `uint16` (`< 0,05 m` por paso en `1:5`).

##### Plan de Implementación
1. Crear `tools/requirements.txt` y configurar `tools/.venv` en Python 3.12 (`rasterio`, `pyproj`, `numpy`, `scipy`, `pytest`), verificando que `tools/.venv/` y `tools/raw_data/` permanezcan ignorados por Git.
2. Implementar `tools/lola_pipeline/ingest_lola_dem.py` leyendo el GeoTIFF/IMG LRO LOLA (más un DEM sintético de prueba para CI/unit tests sin descargar cientos de MB), recortando Shackleton/C1 y escalando X/Y/Z por `1/5`.
3. Exportar tiles `uint16` (16-bit) con 1 px de borde compartido y generar `src/GodotGame/Data/lola_south_pole_manifest.json`.
4. Implementar `tools/lola_pipeline/test_lola_pipeline.py` (`pytest`) validando preservación de pendientes `±0,5°`, ausencia de `NoData` y precisión `uint16`, y documentar el comando de ejecución en `tools/lola_pipeline/README.md`.

##### Alcance
- **Qué entra (In Scope):**
  - Pipeline Python 3.12 (`rasterio`, `pyproj`, `numpy`, `scipy`) versionado en Git en `tools/lola_pipeline/`.
  - Escalado proporcional `1:5` en X, Y y Z preservando pendientes reales (`±0,5°`).
  - Exportación de tiles 16-bit normalizados y manifiesto geodésico JSON.
  - Tests automatizados `pytest` validando pendientes y cuantización.
- **Qué queda fuera (Out of Scope):**
  - Instalación o uso de QGIS (prohibido en `ADR-005`).
  - Cálculo del *Horizon-Map* de 8 acimuts (cubierto en `TECH-015`).
  - Carga en Godot e integración con `PlanetQuadtreeLOD` (cubierto en `TECH-016`).

##### Entregables
- `tools/requirements.txt` y `tools/lola_pipeline/README.md`
- `tools/lola_pipeline/ingest_lola_dem.py`
- `tools/lola_pipeline/test_lola_pipeline.py`
- Tiles 16-bit en `src/GodotGame/Assets/LunarLola/` (Git LFS) y `src/GodotGame/Data/lola_south_pole_manifest.json`

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Cuantización en escalones visibles si el rango de elevación se almacena en 8-bit (`~60 m` por paso en cráteres de 4 km). | Usar estrictamente formato `uint16` (`65.535` niveles → paso `< 0,03 m` en escala 1:5) verificado en `test_lola_pipeline.py`. |
| Costuras de 1 píxel entre tiles adyacentes al muestrear bilinealmente en GPU/CPU. | Exportar cada tile con `1 px` de duplicación perimetral (`(N+1)×(N+1)` o bordes solapados documentados en el manifiesto). |

##### Criterios de Aceptación
- [ ] El pipeline completo corre desde `tools/.venv` en Python 3.12 mediante un único comando CLI sin requerir QGIS ni herramientas GUI externas.
- [ ] `test_lola_pipeline.py` demuestra que las pendientes medidas en el DEM escalado `1:5` coinciden en `±0,5°` con las pendientes del DEM original LOLA (`0` paredes artificiales de `66,8°`).
- [ ] Exporta tiles `uint16` libres de `NoData`/`NaN` con resolución vertical `< 0,05 m/nivel` y el manifiesto `lola_south_pole_manifest.json` completo (incluyendo equivalencia `2 m` en 1:5 = `10 m` en 1:1).
- [ ] Los DEM crudos pesados quedan excluidos de Git en `tools/raw_data/` y los tiles procesados están correctamente versionados bajo Git LFS.

##### Verificación QA
Ejecución de `tools\.venv\Scripts\pytest tools\lola_pipeline\test_lola_pipeline.py` y auditoría de manifiesto/pendientes en `QA-006`.

##### Referencias
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 2.2 #6: NASA LRO LOLA DEM en escala 1:5 sin QGIS y Sección 5.3 #5)`
- `Simulador Espacial Realista en Godot.md (Sección 'Extremos térmicos, polvo abrasivo y el dilema geográfico polar')`
- `docs/adr/ADR-005`

---

<a id="tech-015"></a>
#### [TECH-015] Hornear vectorizadamente Horizon-Map de 8 acimuts (2xRGBA8, 20-25 m/px, <= 32 MB BC7/KTX2)

| Campo | Valor |
| :--- | :--- |
| **ID** | `TECH-015` |
| **Tipo** | Technical Issue |
| **Épica** | EP-03 — Polo Sur Lunar Real con Datos NASA LRO LOLA y Sombras de Horizonte |
| **Feature** | FEAT-08 — Pipeline Python NASA LRO LOLA 1:5 y Horizon-Map de 8 Acimuts |
| **Milestone / Sprint** | `M1B` / Sprint 5 |
| **Prioridad / Estado** | `P0` / `Backlog` |
| **Estimación / SP** | `26 h` / `8 SP` |
| **Dependencias** | `TECH-014` |
| **Labels** | `P0-critico`, `tipo:tech-issue`, `fase-1b`, `area:terreno-lola`, `area:shaders-vfx` |

##### Contexto de Negocio y Técnico
En el Polo Sur lunar la inclinación axial es de apenas `±1,54°` y el Sol recorre los 360° del horizonte rasando las crestas de Shackleton y Connecting Ridge C1. Los *Cascade Shadow Maps* convencionales de un motor 3D solo cubren `~500–1.500 m`, dejando cráteres **PSR** (Regiones Permanentemente Sombreadas de `30 K`) iluminados en gris claro a kilómetros de distancia. A su vez, hornear un mapa de horizonte a `5 m/px` sobre `100×100 km` revienta los `6 GB` de VRAM de la RTX 3050. `TECH-015` extiende el pipeline Python (`FEAT-08`) para hornear vectorizadamente un **Horizon-Map de 8 acimuts (`2×RGBA8`, `20–25 m/px`, `<= 32 MB` BC7/KTX2)**.

##### Especificación Detallada
Implementar `tools/lola_pipeline/bake_horizon_map.py` (y orquestador único `run_all.py`) que calcula de forma vectorizada con `numpy`/`scipy` el ángulo máximo de elevación del horizonte topográfico en **8 sectores acimutales** sobre el DEM escalado `1:5` de `TECH-014`.

### 1. Geometría esférica real (`R_L,1:5 = 347.480 m`)
- Para cada texel $(i, j)$ del parche polar (remuestreado a **`20–25 m/px`** en escala equivalente / tamaño `2048×2048` o `4096×4096` acotado a `<= 32 MB` en BC7/KTX2) y cada uno de los **8 acimuts** $\phi_k = k \cdot 45^\circ$ ($k = 0..7$):
  - Lanzar rayo/barrido vectorizado a lo largo de la dirección $\phi_k$ hasta el radio de horizonte efectivo (cubriendo todo el parche y la caída por curvatura lunar $\Delta z_{\text{curv}}(d) = -\frac{d^2}{2 R_{L,1:5}}$).
  - Calcular el ángulo máximo de oclusión $\theta_{\max}(i, j, k) = \max_{d > 0} \arctan\left(\frac{z(d) - z_0 - d^2/(2R_{L,1:5})}{d}\right)$.
- **Codificación compacta `2×RGBA8`:** mapear $\theta_{\max} \in [-10^\circ, +45^\circ]$ (o `[0°, 45°]` con signo en banda) a `[0, 255]` (`~0,22°` de precisión angular, superior a la mitad del disco solar de `0,53°`), empaquetando acimuts `0, 1, 2, 3` en `horizon_map_0_3.png/ktx2` (`RGBA8`) y `4, 5, 6, 7` en `horizon_map_4_7.png/ktx2` (`RGBA8`).

### 2. Empaquetado VRAM `<= 32 MB` y Reproducibilidad
- Comprimir/preparar ambas texturas para importación `BC7 / KTX2` en Godot 4.7.2 con `VRAM <= 32 MB` total (ej. `2 × 4096×4096 RGBA8 BC7 ≈ 21,3 MB` incluyendo mipmaps).
- Unificar `ingest_lola_dem.py` + `bake_horizon_map.py` en `tools/lola_pipeline/run_all.py` reproducible con 1 comando.

##### Plan de Implementación
1. Implementar `tools/lola_pipeline/bake_horizon_map.py` usando barridos vectorizados en `numpy` a lo largo de los 8 acimuts ($0^\circ, 45^\circ, \dots, 315^\circ$) incorporando corrección exacta de curvatura esférica $-d^2 / (2 R_{L,1:5})$.
2. Empaquetar los 8 canales en `horizon_map_0_3.png` y `horizon_map_4_7.png` (RGBA8, `20–25 m/px`), actualizar `lola_south_pole_manifest.json` con el rango angular `(minAngleDeg, maxAngleDeg)` de decodificación y configurar compresión VRAM `BC7/KTX2` en Godot.
3. Crear orquestador `tools/lola_pipeline/run_all.py` que ejecuta DEM + Horizon-Map + validación en un solo comando reproducible.
4. Añadir tests en `tools/lola_pipeline/test_horizon_map.py` verificando: (a) ángulo de horizonte exacto en un cráter cónico sintético (`±0,3°`), (b) que el fondo de Shackleton presenta $\theta_{\max} > +1,54^\circ$ en los 8 acimuts (PSR confirmado) y que crestas de C1 tienen sectores con $\theta_{\max} < 1,54^\circ$, y (c) peso VRAM `<= 32 MB`.

##### Alcance
- **Qué entra (In Scope):**
  - Cálculo vectorizado de *Horizon-Map* de 8 acimuts con curvatura lunar real `R = 347,5 km`.
  - Empaquetado en `2×RGBA8` (`20–25 m/px`) con presupuesto VRAM comprimido `<= 32 MB` BC7/KTX2.
  - Orquestador de 1 comando `run_all.py` y validación automatizada `pytest`.
- **Qué queda fuera (Out of Scope):**
  - Shader Godot que consume el *Horizon-Map* (cubierto en `US-010`).
  - Cálculo dinámico en tiempo real de sombras de edificios construidos sobre el terreno (Capítulo 2 `EPIC-007`).

##### Entregables
- `tools/lola_pipeline/bake_horizon_map.py` y `tools/lola_pipeline/run_all.py`
- `tools/lola_pipeline/test_horizon_map.py`
- `src/GodotGame/Assets/LunarLola/horizon_map_0_3.*` y `horizon_map_4_7.*` (`<= 32 MB` VRAM BC7/KTX2)

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Tiempo de cómputo de varias horas si se implementan bucles Python anidados por píxel. | Vectorizar completamente con `numpy` (barrido por líneas/diagonales o `numba`/`scipy` sobre filas enteras) logrando horneado en `< 2–5 min` en Ryzen 5 5500. |
| Olvidar el término de curvatura $-d^2 / (2 R_L)$ sobreestimando la sombra de montañas lejanas en escala 1:5. | Incluir la corrección esférica exacta y validarla con un test de esfera lisa sin relieve donde $\theta_{\max} \le 0^\circ$ en toda dirección. |

##### Criterios de Aceptación
- [ ] El horneado vectorizado calcula los 8 acimuts incorporando la curvatura lunar `1:5` (`R = 347.480 m`) y pasa `test_horizon_map.py` con precisión `±0,3°` en geometría analítica conocida.
- [ ] Los puntos muestreados en el fondo del cráter Shackleton registran $\theta_{\max} > +1,54^\circ$ en los 8 acimuts (confirmando PSR permanente), mientras que puntos en el borde/Connecting Ridge C1 muestran ventanas iluminadas coherentes con LRO.
- [ ] Las dos texturas `RGBA8` (`20–25 m/px`) importadas como `BC7/KTX2` ocupan `<= 32 MB` totales en VRAM verificados en RenderDoc.
- [ ] Todo el pipeline (`DEM + Horizon-Map + tests`) corre de forma reproducible con un único comando (`run_all.py`).

##### Verificación QA
Ejecución de `pytest tools/lola_pipeline/`, validación de ángulos en Shackleton/C1 y medición VRAM BC7 en RenderDoc durante `QA-006`.

##### Referencias
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 2.2 #6: Horizon-Map de 8 acimuts 2xRGBA8 20-25 m/px)`
- `Simulador Espacial Realista en Godot.md (Sección 'Extremos térmicos y dilema geográfico polar')`

---

<a id="tech-016"></a>
#### [TECH-016] Integrar parche polar LOLA 16-bit en PlanetQuadtreeLOD con blending sin costuras y ConcavePolygonShape3D

| Campo | Valor |
| :--- | :--- |
| **ID** | `TECH-016` |
| **Tipo** | Technical Issue |
| **Épica** | EP-03 — Polo Sur Lunar Real con Datos NASA LRO LOLA y Sombras de Horizonte |
| **Feature** | FEAT-09 — Terreno Polar Shackleton, Self-Shadowing PSR y Anclaje en Superficie |
| **Milestone / Sprint** | `M1B` / Sprint 5 |
| **Prioridad / Estado** | `P0` / `Backlog` |
| **Estimación / SP** | `28 h` / `8 SP` |
| **Dependencias** | `TECH-014`, `TECH-009` |
| **Labels** | `P0-critico`, `tipo:tech-issue`, `fase-1b`, `area:terreno-lola`, `area:godot` |

##### Contexto de Negocio y Técnico
El parche polar real LRO LOLA (`TECH-014`) cubre la zona sur (`Shackleton` + `Connecting Ridge C1`), mientras el resto de la Luna sigue siendo generado por el *Cube-Sphere Quadtree* procedural (`TECH-008`). Si ambos terrenos se superponen sin una función de mezcla suave y sin paridad absoluta entre CPU (`IPlanetHeightProvider`), GPU y `ConcavePolygonShape3D` (`TECH-009`), aparecen acantilados falsos en el borde del parche o descalces entre patas del módulo lunar y suelo visible. `TECH-016` integra el parche LOLA en `PlanetQuadtreeLOD` (`FEAT-09`).

##### Especificación Detallada
Implementar `LolaPolarHeightProvider.cs` en `SimCore`/`GodotGame` y extender `PlanetQuadtreeLOD` + `TerrainColliderStreamer` para cargar los tiles 16-bit de `lola_south_pole_manifest.json` sobre el Polo Sur lunar con transición invisible hacia el relieve procedural global.

### 1. Proyección Estereográfica Polar Inversa y Muestreo Bilineal 16-bit
- Dada cualquier dirección unitaria `Vector3D unitDir` sobre la esfera lunar, proyectarla al plano estereográfico polar sur $(X, Y)$.
- Si $(X, Y)$ cae dentro del bounding box del parche LOLA (`20×20 km` en `1:5`), muestrear bilinealmente el tile `uint16` correspondiente en `double` y decodificar $z_{\text{LOLA}} = z_{\min} + (v / 65535) \cdot (z_{\max} - z_{\min})$.

### 2. Blending sin costuras (`smoothstep` radial)
- Definir una franja perimetral de transición (`10 %` exterior del parche, p. ej. `r ∈ [8,5 km; 10,0 km]`): aplicar $w = \text{smoothstep}(r_{\text{out}}, r_{\text{in}}, r)$ para mezclar $z = w \cdot z_{\text{LOLA}} + (1 - w) \cdot z_{\text{proc}}$ tanto en altura como en normales.
- La misma función `LolaBlendedHeightProvider` alimenta la generación de vértices de `ChunkMeshBuilder` y la construcción de `ConcavePolygonShape3D` (`TECH-009`), garantizando **paridad exacta `< 0,15 m`** en todo Shackleton/C1.

### 3. Gestión de memoria en RTX 3050 / 16 GB RAM
- Cargar los tiles 16-bit solo al entrar en la SOI lunar (o bajo demanda LRU) y liberarlos al regresar a la Tierra para no retener RAM/VRAM ociosa.

##### Plan de Implementación
1. Implementar `src/SimCore/Terrain/LolaPolarProjection.cs` (proyección estereográfica polar sur exacta y máscara radial `smoothstep`) con tests `xUnit` validando continuidad $C^1$ en el borde del parche.
2. Implementar `src/GodotGame/Planet/LolaHeightTileCache.cs` cargando los tiles 16-bit desde `lola_south_pole_manifest.json` con interpolación bilineal exacta y descarga limpia al salir de la SOI lunar.
3. Conectar `LolaBlendedHeightProvider` a `PlanetQuadtreeLOD` (`TECH-008`) y `TerrainColliderStreamer` (`TECH-009`) para que tanto mallas como `ConcavePolygonShape3D` compartan exactamente la misma fuente de elevación.
4. Ejecutar vuelo rasante recorriendo el perímetro de transición LOLA ↔ procedural y el borde de Shackleton verificando `0` escalones, error CPU/malla/colisión `< 0,15 m` y `>= 60 FPS`.

##### Alcance
- **Qué entra (In Scope):**
  - Cargador de tiles `uint16` LOLA 1:5 y proyección estereográfica polar exacta.
  - Blending radial `smoothstep` sin costuras hacia el terreno procedural lunar.
  - Paridad exacta entre elevación CPU, malla visual y colisionador `ConcavePolygonShape3D` (`< 0,15 m`).
- **Qué queda fuera (Out of Scope):**
  - Shader de iluminación/sombras *Horizon-Map* (cubierto en `US-010`).
  - *Ground Clamps* para anclaje en pendientes (cubierto en `US-011`).
  - Parches LOLA adicionales fuera del Polo Sur (no necesarios en Cap. 1).

##### Entregables
- `src/SimCore/Terrain/LolaPolarProjection.cs` y `src/SimCore.Tests/LolaPolarProjectionTests.cs`
- `src/GodotGame/Planet/LolaHeightTileCache.cs` y `LolaBlendedHeightProvider.cs`
- Integración en `PlanetQuadtreeLOD.cs` y `TerrainColliderStreamer.cs`

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Artefactos de escalonamiento por lectura de 8-bit accidental si Godot importa los PNG como RGBA8 sRGB en vez de 16-bit lineales. | Leer los datos de elevación en C# desde archivos binarios crudos `.r16` (`ushort[]`) o PNG 16-bit sin re-compresión de Godot, garantizando precisión lineal completa. |
| Desfase entre la esquina de cara `-Y` del Cube-Sphere y el parche polar LOLA provocando grietas. | Evaluar `LolaBlendedHeightProvider` directamente a partir del vector unitario esférico `unitDir`, independientemente de la cara del cubo. |

##### Criterios de Aceptación
- [ ] El sobrevuelo a `50–500 m` AGL alrededor de todo el perímetro del parche LOLA presenta `0` escalones, `0` costuras ni grietas hacia el terreno lunar procedural.
- [ ] Muestreo automatizado de 500 puntos sobre Shackleton y Connecting Ridge C1 confirma diferencia `|altura_CPU - malla/colisionador| < 0,15 m`.
- [ ] El descenso desde `5 km` AGL hasta el borde de Shackleton mantiene `>= 60 FPS` en RTX 3050 con picos BVH `< 4,0 ms` (`<= 1` shape/tick físico, `0` skirts).
- [ ] Los buffers de tiles LOLA se liberan limpiamente al abandonar la SOI lunar sin fugas de RAM/VRAM.

##### Verificación QA
Sobrevuelo del borde polar, test de paridad CPU/malla/colisionador (`< 0,15 m`) y perfilado de descenso en `QA-006`.

##### Referencias
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 2.2 #2 y #6)`
- `docs/adr/ADR-005`

---

<a id="us-010"></a>
#### [US-010] Visualizar cimas iluminadas y cráteres PSR en oscuridad realista con Horizon-Map Self-Shadowing

| Campo | Valor |
| :--- | :--- |
| **ID** | `US-010` |
| **Tipo** | User Story |
| **Épica** | EP-03 — Polo Sur Lunar Real con Datos NASA LRO LOLA y Sombras de Horizonte |
| **Feature** | FEAT-09 — Terreno Polar Shackleton, Self-Shadowing PSR y Anclaje en Superficie |
| **Milestone / Sprint** | `M1B` / Sprint 5 |
| **Prioridad / Estado** | `P0` / `Backlog` |
| **Estimación / SP** | `24 h` / `8 SP` |
| **Dependencias** | `TECH-015`, `TECH-016` |
| **Labels** | `P0-critico`, `tipo:user-story`, `fase-1b`, `area:shaders-vfx`, `area:terreno-lola` |

##### Contexto de Negocio y Técnico
La identidad científica y jugable del Polo Sur lunar reside en su iluminación extrema: picos de luz casi perpetua (Connecting Ridge C1, 85,5–88 % anual) adyacentes a cráteres PSR sumidos en oscuridad absoluta a `30 K`. Sin *Horizon-Map Self-Shadowing*, los cráteres lejanos pierden sus sombras fuera del rango CSM (`~1 km`) y se ven planos y grises. `US-010` entrega el shader `LunarHorizonTerrain` (`FEAT-09`) consumiendo las texturas `2×RGBA8` de `TECH-015`.

##### Historia de Usuario
- **Como** explorador lunar
- **Quiero** distinguir visualmente desde órbita y en descenso las crestas iluminadas y los cráteres en sombra permanente reales de Shackleton
- **Para** pueda elegir zonas de alunizaje seguras y realistas sin artefactos de sombras

##### Especificación Detallada
Implementar `src/GodotGame/Shaders/LunarHorizonTerrain.gdshader` y su enlace C# `LunarHorizonShaderController.cs` para renderizar sombras kilométricas exactas y penumbra solar realista en el Polo Sur lunar.

### Algoritmo de Shader (`LunarHorizonTerrain.gdshader`)
1. **Cálculo de coordenadas solares locales:** a partir de la dirección solar 64-bit `sun_dir_world` (proyectada al marco lunar) y la posición del fragmento sobre el parche polar, calcular el acimut local $\phi_{\text{sun}} \in [0, 2\pi)$ y la elevación solar $\theta_{\text{sun}} = \arcsin(\mathbf{n}_{\text{sphere}} \cdot \mathbf{d}_{\text{sun}})$.
2. **Interpolación angular de los 8 sectores:** seleccionar los 2 canales adyacentes $k_0 = \lfloor \phi / 45^\circ \rfloor$ y $k_1 = (k_0 + 1) \bmod 8$ de las 2 texturas `RGBA8` (`horizon_map_0_3` y `horizon_map_4_7`), decodificar los ángulos de horizonte $\theta_{h0}, \theta_{h1}$ y realizar interpolación lineal $\theta_h = \text{mix}(\theta_{h0}, \theta_{h1}, f_\phi)$.
3. **Penumbra física del disco solar (`0,53°`):** calcular el factor de visibilidad solar suave:
   $$V_{\text{sun}} = \text{smoothstep}(\theta_h - 0{,}265^\circ, \theta_h + 0{,}265^\circ, \theta_{\text{sun}})$$
   combinado con difusión de regolito realista (modelo **Hapke / Oren-Nayar / Lommel-Seeliger** simplificado que reproduce el efecto de oposición lunar y el alto contraste sin atmósfera) y atenuación limpia hacia luz local para sombras de corto alcance de la nave (`DirectionalLight3D` CSM `< 500 m`).
4. **Transición en bordes del parche:** atenuar suavemente el peso del *Horizon-Map* con la misma máscara `smoothstep` radial de `TECH-016` hacia iluminación esférica estándar en el resto de la Luna.

### Experiencia de usuario
- Desde LLO (`100 km`) hasta el alunizaje final, el jugador distingue inequívocamente las crestas brillantes de Shackleton/C1 y los abismos PSR negro profundo incluso a `> 10 km`, con luz rasante sin *shadow acne* ni *peter-panning*.

##### Plan de Implementación
1. Crear `src/GodotGame/Shaders/LunarHorizonTerrain.gdshader` implementando muestreo de `2×RGBA8`, interpolación entre los 2 acimuts adyacentes, penumbra solar de `0,53°`, shading difuso tipo Oren-Nayar/Lommel-Seeliger y mezcla suave en el perímetro del parche.
2. Crear `src/GodotGame/Planet/LunarHorizonShaderController.cs` enlazando las texturas `BC7/KTX2`, metadatos de `lola_south_pole_manifest.json` y el vector solar actualizado por `CelestialEphemeris`.
3. Agregar control de depuración temporal de rotación solar 360° (a elevación `±1,54°`) para validar visualmente el ciclo completo de iluminación polar en 1 minuto.
4. Medir el pase completo del shader en **RenderDoc** a `1920×1080` sobre RTX 3050 asegurando presupuesto para `>= 60 FPS`.

##### Alcance
- **Qué entra (In Scope):**
  - Shader `LunarHorizonTerrain.gdshader` con *Horizon-Map Self-Shadowing* de 8 acimuts y penumbra `0,53°`.
  - Shading de regolito de alto contraste sin atmósfera compatible con CSM local de la nave.
  - Verificación de rotación solar 360° y medición GPU en RenderDoc.
- **Qué queda fuera (Out of Scope):**
  - Simulación energética de paneles solares acoplados al *Horizon-Map* en `LunarBaseCatchUpSim` (Capítulo 2 `EPIC-007`, aunque este shader deja la misma textura lista para lectura en CPU).
  - Efecto de polvo levantado por pluma al alunizar (Capítulo 2 `EPIC-010`).

##### Entregables
- `src/GodotGame/Shaders/LunarHorizonTerrain.gdshader`
- `src/GodotGame/Planet/LunarHorizonShaderController.cs`
- Evidencia de time-lapse 360° y captura RenderDoc

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Banding o escalones visibles en el límite de sombra al mover el Sol lentamente a `±1,54°`. | Aplicar filtrado bilineal hardware en las texturas `2×RGBA8` + interpolación lineal entre los 2 acimuts adyacentes + `smoothstep` sobre el diámetro solar real de `0,53°`. |
| Conflicto visual entre la sombra del *Horizon-Map* y las sombras CSM locales proyectadas por la nave sobre el terreno. | Combinar multiplicativamente `min(V_horizon, shadow_csm_local)` usando el pase `LIGHT` de Godot para conservar sombras nítidas de las patas sobre suelo iluminado y oscuridad total en PSR. |

##### Criterios de Aceptación
- [ ] Dado el Sol rotando 360° en acimut a elevación `±1,54°` sobre el Polo Sur lunar, Cuando el jugador observa Shackleton y Connecting Ridge C1 desde órbita o descenso (`> 10 km` y `< 1 km`), Entonces las crestas iluminadas destacan nítidamente mientras los cráteres PSR permanecen en oscuridad profunda sin iluminación grisácea falsa.
- [ ] Dado el borde de sombra topográfica sobre las crestas polares, Cuando la elevación solar cruza el ángulo del horizonte, Entonces se dibuja una penumbra suave coherente con `0,53°` de diámetro solar con `0` *shadow acne* ni *peter-panning*.
- [ ] Dado una nave aterrizada sobre una cresta iluminada, Cuando el Sol incide rasante, Entonces la nave proyecta su sombra CSM local sobre el terreno sin romper la iluminación del *Horizon-Map*.
- [ ] Dado `LunarHorizonTerrain` ejecutándose a `1920×1080` en RTX 3050, Cuando se mide su pase en RenderDoc, Entonces el framerate global se mantiene `>= 60 FPS` y la VRAM total `<= 4,8 GB`.

##### Verificación QA
Time-lapse completo de 360° solar sobre Shackleton/C1 + captura RenderDoc en `QA-006`.

##### Referencias
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 2.2 #6: Horizon-Map Self-Shadowing y disco solar 0,53°)`
- `Simulador Espacial Realista en Godot.md (Sección 'Extremos térmicos y dilema geográfico polar')`

---

<a id="us-011"></a>
#### [US-011] Alunizar y permanecer anclado sin deslizar en pendientes polares reales mediante Ground Clamps

| Campo | Valor |
| :--- | :--- |
| **ID** | `US-011` |
| **Tipo** | User Story |
| **Épica** | EP-03 — Polo Sur Lunar Real con Datos NASA LRO LOLA y Sombras de Horizonte |
| **Feature** | FEAT-09 — Terreno Polar Shackleton, Self-Shadowing PSR y Anclaje en Superficie |
| **Milestone / Sprint** | `M1B` / Sprint 5 |
| **Prioridad / Estado** | `P1` / `Backlog` |
| **Estimación / SP** | `18 h` / `5 SP` |
| **Dependencias** | `TECH-016`, `US-010`, `TECH-011` |
| **Labels** | `P1-alto`, `tipo:user-story`, `fase-1b`, `area:fisica-jolt`, `area:persistencia` |

##### Contexto de Negocio y Técnico
En la Luna (`g = 1,625 m/s²`), la baja fuerza normal hace que un módulo lunar apoyado en pendientes reales de cráteres LOLA (`10°–15°`) tienda a deslizarse lentamente, vibrar en Jolt Physics o salir catapultado al aplicar *Time Warp* o recargar `F9`. `US-011` implementa **Ground Clamps** automáticos vinculados al subestado `Grounded_Clamped` (`TECH-011`) y a `SurfaceState` (`US-006`), completando la experiencia polar de `FEAT-09`.

##### Historia de Usuario
- **Como** jugador
- **Quiero** que mi módulo lunar se ancle de forma estable al alunizar en pendientes reales de cráteres
- **Para** no se deslice ni explote durante Time Warp o al recargar la partida y pueda despegar limpiamente de regreso a la Tierra

##### Especificación Detallada
Implementar `src/GodotGame/Core/GroundClampController.cs` integrando detección de asentamiento estable sobre terreno real LOLA/procedural, anclaje determinista en `SurfaceState` y liberación suave al despegar.

### Flujo del usuario y estados
1. **Contacto y estabilización:** al tocar terreno con las patas de aterrizaje, el módulo disipa energía por contacto Jolt con fricción calibrada. Cuando se cumplen simultáneamente: (a) al menos 1 contacto con terreno, (b) velocidad lineal relativa a la superficie `< 0,20 m/s`, (c) velocidad angular `< 0,05 rad/s`, (d) motor apagado (`throttle == 0`) y (e) inclinación de terreno `<= 25°` sostenidos durante `0,5 s`, se activan automáticamente los **Ground Clamps**.
2. **Estado Anclado (`Grounded_Clamped`):**
   - `VesselPhysicsController` congela el `RigidBody3D` (`Freeze = true`, `FreezeMode = Kinematic`), bloquea mutaciones de `CenterOfMass` en Jolt (`ADR-002`) y graba la pose exacta en `SurfaceState (bodyId, lat, lon, altAboveTerrain, localRotationQuat, clamped = true)`.
   - El HUD muestra indicador verde **`ANCLADO (GROUND CLAMP)`** + pendiente local en grados.
   - Permite activar *Time Warp* hasta `100.000×` sobre la superficie para observar la rotación solar de 360° y elegir ventana de despegue, así como guardar/recargar `F5`/`F9` con `0 m` de deriva.
3. **Despegue limpio:** apenas el jugador enciende el motor principal superando **`TWR_local > 1,02`** (o acciona desacople de etapa de ascenso), los *Ground Clamps* se liberan instantáneamente en `_PhysicsProcess`, descongelando el cuerpo hacia `ActiveFlight` sin tirones ni colisión con el suelo.

### Casos borde
- **Pendiente extrema (`> 25°`):** no activa *Ground Clamps* si la nave está volcando (ángulo de actitud `> 40°` respecto a la vertical), permitiendo física de vuelco realista con alerta en HUD.

##### Plan de Implementación
1. Implementar `src/SimCore/Physics/GroundClampEvaluator.cs` (reglas puras de activación/liberación, cálculo de pendiente superficial y transformación `SurfaceState ↔ WorldTransform64`) con tests `xUnit`.
2. Implementar `src/GodotGame/Core/GroundClampController.cs` acoplado a `VesselPhysicsController` (`TECH-011`), `MissionSaveLoadCoordinator` (`US-006`) y `TimeWarpManager` (`US-005`).
3. Añadir indicador de estado `ANCLADO` y lectura de pendiente local en `TelemetryHUD`.
4. Probar alunizajes reales en 3 pendientes del parche LOLA (`5°`, `12°`, `15°`) ejecutando en cada una: asentamiento → `Time Warp 10.000×` → `F5`/`F9` → despegue con `TWR_lunar > 1` hacia LLO.

##### Alcance
- **Qué entra (In Scope):**
  - Activación automática de *Ground Clamps* al estabilizarse (`v < 0,2 m/s`, `0,5 s`, motor apagado) y persistencia en `SurfaceState`.
  - Estabilidad absoluta durante *Time Warp* en superficie y recarga `F5`/`F9`.
  - Liberación limpia al despegar con `TWR_local > 1,02` o separación de etapa de ascenso.
- **Qué queda fuera (Out of Scope):**
  - Animación definitiva de amortiguadores hidráulicos de patas `.glb` (Fase 2 `TECH-019`).
  - Anclaje de hábitats inflables o bases lunares modulares (Capítulo 2 `EPIC-006`).

##### Entregables
- `src/SimCore/Physics/GroundClampEvaluator.cs` y tests en `SimCore.Tests`
- `src/GodotGame/Core/GroundClampController.cs`
- Indicador `ANCLADO` + pendiente local en `TelemetryHUD`

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| La nave vuelve a engancharse al suelo 1 frame después de despegar porque su velocidad vertical todavía es `< 0,2 m/s`. | Exigir `throttle == 0` y un *cooldown* de `1,5 s` tras la liberación del clamp antes de permitir re-anclaje. |
| Pequeño desplazamiento al cambiar LOD del terreno bajo la nave anclada. | Fijar `altAboveTerrain` respecto a la elevación exacta de `LolaBlendedHeightProvider` (que ya garantiza paridad `< 0,15 m`) y mantener la nave inmóvil mientras está `clamped = true`. |

##### Criterios de Aceptación
- [ ] Dado un módulo lunar alunizando en una pendiente real LOLA de `10°–15°`, Cuando su velocidad cae `< 0,2 m/s` durante `0,5 s` con motor apagado, Entonces se activan los *Ground Clamps*, el HUD indica `ANCLADO` y el módulo permanece completamente inmóvil sin deslizarse ni vibrar.
- [ ] Dado el módulo anclado en pendiente `12°–15°`, Cuando el jugador aplica *Time Warp* hasta `10.000×` y ejecuta `F5`/`F9`, Entonces el módulo conserva su posición exacta sobre el terreno rotante con `0 m` de deriva y `0` rebotes al volver a `1×`.
- [ ] Dado el módulo anclado en la Luna, Cuando el jugador enciende el motor principal superando `TWR_lunar > 1,02`, Entonces los *Ground Clamps* se liberan suavemente sin quedarse atrapados ni disparar colisiones fantasma, permitiendo ascender limpiamente a LLO.
- [ ] Dado un alunizaje fallido con inclinación de vuelco `> 40°`, Cuando la nave impacta una ladera empinada, Entonces los *Ground Clamps* no congelan artificialmente la caída y permiten el vuelco físico realista.

##### Verificación QA
Pruebas de alunizaje + Time Warp + `F5`/`F9` + despegue en 3 pendientes LOLA (`5°`, `12°`, `15°`) durante `QA-006`.

##### Referencias
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 2.2 #8 y Sección 3: Máquina de Estados Grounded_Clamped)`
- `docs/backlog/SPRINT_0_DETALLADO.md (Sección 5.1: SurfaceState clamped: true)`

---

<a id="qa-006"></a>
#### [QA-006] QA Sprint 5: Auditoría geodésica LOLA 1:5, sombras PSR 360°, Ground Clamps y presupuesto VRAM <= 4,8 GB

| Campo | Valor |
| :--- | :--- |
| **ID** | `QA-006` |
| **Tipo** | QA Task |
| **Épica** | EP-03 — Polo Sur Lunar Real con Datos NASA LRO LOLA y Sombras de Horizonte |
| **Feature** | FEAT-09 — Terreno Polar Shackleton, Self-Shadowing PSR y Anclaje en Superficie |
| **Milestone / Sprint** | `M1B` / Sprint 5 |
| **Prioridad / Estado** | `P0` / `Backlog` |
| **Estimación / SP** | `12 h` / `3 SP` |
| **Dependencias** | `US-011` |
| **Labels** | `P0-critico`, `tipo:qa`, `fase-1b`, `area:qa`, `area:terreno-lola` |

##### Contexto de Negocio y Técnico
Sprint 5 cierra el Milestone **`M1B`** (Polo Sur Lunar Real LRO LOLA + Horizon-Map + Ground Clamps). Antes de pasar a la Fase 2 (VAB modular y catálogo de materiales, ~686 h), `QA-006` audita la fidelidad geodésica 1:5, el self-shadowing polar de 360°, la estabilidad de alunizaje en pendientes reales y el cumplimiento estricto del techo de **`4,8 GB` VRAM** en la RTX 3050 de 6 GB.

##### Especificación Detallada
Ejecutar la auditoría formal completa del Milestone `M1B` sobre `TECH-014`, `TECH-015`, `TECH-016`, `US-010` y `US-011`.

### Matriz de Casos de Prueba (`QA-006`)
| ID | Área | Escenario / Entrada | Herramienta | Umbral / Resultado Esperado |
| :--- | :--- | :--- | :--- | :--- |
| **TC-01** | Pipeline Python | Ejecutar `run_all.py` y `pytest tools/lola_pipeline/` en `tools/.venv` | Python 3.12 CLI | 1 comando reproducible, `0` QGIS, pendientes `±0,5°`, `0` NoData |
| **TC-02** | Horizon-Map VRAM | Inspeccionar `horizon_map_0_3` y `4_7` (BC7/KTX2) y ángulos en Shackleton/C1 | RenderDoc + `pytest` | Peso VRAM `<= 32 MB`, PSR Shackleton `> 1,54°` en 8 acimuts |
| **TC-03** | Parche + Costuras | Vuelo rasante sobre borde LOLA↔procedural + muestreo 500 puntos en Shackleton/C1 | Godot 4.7.2 + Overlay | `0` escalones/grietas, `|CPU - malla/colisión| < 0,15 m`, picos BVH `< 4 ms` |
| **TC-04** | Sombras PSR 360° | Time-lapse rotación solar 360° a `±1,54°` (desde `> 10 km` y `< 1 km`) | Godot 4.7.2 + captura | Crestas C1 iluminadas, cráteres PSR negro profundo, penumbra `0,53°`, `0` *shadow acne* severo |
| **TC-05** | Ground Clamps | Alunizar en 3 pendientes LOLA (`5°`, `12°`, `15°`) → Time Warp `10.000×` → `F5`/`F9` → despegue | Godot 4.7.2 | 3/3 sin deslizamiento, `0 m` deriva tras reload, despegue limpio a LLO |
| **TC-06** | Presupuesto GPU/GC | Escena polar completa + nave a `1920×1080` en RTX 3050 | RenderDoc + VS 2026 | **VRAM `<= 4,8 GB`**, **`>= 60 FPS`**, `0` pausas GC Gen2, descarga limpia al volver a Tierra |
| **TC-07** | Regresión M0–M1A | `dotnet test` completo + verificación vuelo Tierra→Polo Sur LOLA→Tierra | CLI + Godot | 100 % verde `< 1 s`, `0` regresiones |

### Plantilla de Evidencia QA (`docs/qa/QA-006_report.md`)
- Commit hash, tabla `TC-01`..`TC-07`, log `pytest`, capturas de 4 ángulos solares (0°, 90°, 180°, 270°), captura RenderDoc VRAM `<= 4,8 GB` y tabla de 3 pendientes con `0` bugs `P0`/`P1`.

##### Plan de Implementación
1. Ejecutar `tools\.venv\Scripts\pytest tools\lola_pipeline\` y `dotnet test` (`TC-01`, `TC-07`).
2. Ejecutar sobrevuelo perimetral y muestreo CPU/malla/colisionador en Shackleton/C1 (`TC-03`).
3. Correr el ciclo solar 360° (`±1,54°`) capturando evidencias visuales de crestas iluminadas y PSR negro profundo (`TC-04`) y auditar en RenderDoc el peso VRAM del *Horizon-Map* (`<= 32 MB`) y de la escena completa (`<= 4,8 GB`) (`TC-02`, `TC-06`).
4. Ejecutar las 3 pruebas de alunizaje + Time Warp + `F5`/`F9` + despegue en `5°`, `12°` y `15°` (`TC-05`) y publicar `docs/qa/QA-006_report.md` cerrando Milestone `M1B`.

##### Alcance
- **Qué entra (In Scope):**
  - Auditoría completa del Milestone `M1B` (`TC-01`..`TC-07`).
  - Verificación geodésica, visual 360°, funcional de *Ground Clamps* y presupuesto VRAM `<= 4,8 GB`.
  - Reporte `docs/qa/QA-006_report.md`.
- **Qué queda fuera (Out of Scope):**
  - Construcción de cohetes en VAB (`QA-007`).
  - Simulación energética/térmica de base lunar sobre LOLA (Capítulo 2 `QA-014`).

##### Entregables
- `docs/qa/QA-006_report.md` con matriz `TC-01`..`TC-07`, capturas 360° y captura RenderDoc VRAM `<= 4,8 GB`

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Evaluar sombras PSR solo en un ángulo solar fijo donde un cráter coincide en sombra por azar. | Exigir barrido completo de 360° en acimut (`0°, 90°, 180°, 270°` y ángulos intermedios) confirmando que el fondo de Shackleton nunca se ilumina. |
| Ejecutar las pruebas de *Ground Clamps* solo sobre una cresta plana de `2°`, ocultando deslizamientos en pendientes reales de `12°–15°`. | Exigir evidencia de las 3 pendientes crecientes (`5°`, `12°` y `15°`) en Shackleton/C1 incluyendo `Time Warp 10.000×` y `F5`/`F9` en cada una. |

##### Criterios de Aceptación
- [ ] Verificación geodésica confirma pendientes LOLA `1:5` dentro de `±0,5°` y `0` descalces CPU/malla/colisionador `> 0,15 m` en todo el parche Shackleton/C1.
- [ ] Rotación solar completa 360° a `±1,54°` confirma cráteres PSR en oscuridad profunda (`> 10 km` y `< 1 km`), penumbra de `0,53°` y `0` artefactos severos de *shadow acne*.
- [ ] Alunizaje en las 3 pendientes (`5°`, `12°`, `15°`) con *Ground Clamps*, *Time Warp* `10.000×`, `F5`/`F9` y despegue aprueba 3/3 sin deslizamientos ni deriva.
- [ ] Captura RenderDoc confirma VRAM de *Horizon-Map* `<= 32 MB` y escena polar completa `<= 4,8 GB` a `>= 60 FPS` en RTX 3050; `docs/qa/QA-006_report.md` cerrado con `0` bugs `P0`/`P1`.

##### Verificación QA
Auto-verificado mediante evidencias trazables en `docs/qa/QA-006_report.md` (pytest, RenderDoc, capturas 360° y pruebas en 3 pendientes).

##### Referencias
- `docs/backlog/DOR_Y_DOD.md (Sección 5: Estrategia de QA)`
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 2.2 #6 y Sección 4: Fase 1B)`

---

### Milestone `M2` — M2 — Fase 2: VAB 15 Piezas, Materiales Core y Producto 1.0

<a id="tech-017"></a>
#### [TECH-017] Implementar VabPartGraph 100 % C# (grafo de piezas, anclajes y serialización bidireccional JSON v1)

| Campo | Valor |
| :--- | :--- |
| **ID** | `TECH-017` |
| **Tipo** | Technical Issue |
| **Épica** | EP-04 — Ingeniería Modular (VAB), Materiales Core, Economía y Lanzamiento Producto 1.0 |
| **Feature** | FEAT-10 — Editor Modular VAB 3D y Calculadora de Ingeniería en Vivo |
| **Milestone / Sprint** | `M2` / Sprint 6 |
| **Prioridad / Estado** | `P0` / `Backlog` |
| **Estimación / SP** | `28 h` / `8 SP` |
| **Dependencias** | `TECH-007`, `QA-006` |
| **Labels** | `P0-critico`, `tipo:tech-issue`, `fase-2`, `area:vab`, `area:simcore`, `area:persistencia` |

##### Contexto de Negocio y Técnico
Con el vuelo Tierra–Luna–Tierra y el Polo Sur LOLA validados (`M1A` y `M1B`), la Fase 2 (`M2`) introduce el corazón creativo del juego: el taller modular **VAB** (`FEAT-10`). Para evitar duplicar lógica entre el VAB y el vuelo, `VabPartGraph` debe residir en `SimCore` (100 % C# puro, libre de Godot) y serializar bidireccionalmente exactamente al mismo contrato `CraftDefinitionV1` JSON v1 congelado en `TECH-007`, habilitando además la partición en subgrafos conexos al hacer *staging* o fallos estructurales.

##### Especificación Detallada
Implementar en `src/SimCore/Vab/` el modelo de datos puro **`VabPartGraph`** que gobierna la topología de piezas, anclajes axiales/radiales, grupos de simetría, secuencia de *staging* y conversión bidireccional con `CraftDefinitionV1`.

### 1. Estructura de Grafo y Anclajes (`VabPartGraph.cs`)
- Árbol dirigido con raíz `RootPartId` (típicamente la cápsula o computadora de vuelo) donde cada nodo `PartGraphNode` almacena: `PartId`, `CatalogPartId`, `ParentPartId`, `ParentAttachNodeId`, `ChildAttachNodeId`, `LocalTransform` (`Vector3D`, `QuaternionD`), `SymmetryGroupId`, `SymmetryCount` (`1, 2, 3, 4, 6`), `MaterialId`, `PropellantId`, `TpsId`, `StageIndex` y parámetros de cofia opcionales.
- Operaciones atómicas puras (base del patrón Command para `US-013`): `AddPart`, `AddSymmetricParts`, `RemoveSubtree`, `ReparentSubtree`, `MoveStage`, `SetPartMaterial`, `SetPartPropellant`, `CloneSubtree`.
- **Validación de invariantes en cada mutación:** conectividad completa desde raíz (`0` nodos huérfanos), `0` ciclos, anclajes ocupados únicos (axiales) y puertos compatibles.

### 2. Partición en Subgrafos Conexos (Staging y Rotura)
- `SplitAtDecouplers(int stageIndex)` y `SplitAtNode(string partId)`: ejecutan BFS/DFS determinista devolviendo la lista de subgrafos conexos resultantes (etapa activa + etapas descartadas), listos para que `CraftSpawner` cree los `RigidBody3D` compuestos correspondientes en vuelo.

### 3. Serialización JSON v1 y Rendimiento
- `ToCraftDefinitionV1()` / `FromCraftDefinitionV1(CraftDefinitionV1)` con round-trip 100 % sin pérdidas.
- Recalcular propiedades completas (`RocketMassSteiner` + `BarrowmanCpCalculator` + $\Delta v$ por etapa) sobre un cohete de **60 piezas** debe tomar **`< 1,0 ms`** en Ryzen 5 5500.

##### Plan de Implementación
1. Definir `PartGraphNode`, `AttachNodeDef` (axial/radial), `SymmetryGroup` y `VabPartGraph` en `src/SimCore/Vab/`.
2. Implementar las operaciones de mutación, validación de conectividad/ciclos y partición en subgrafos conexos (`SplitAtDecouplers`, `SplitAtNode`).
3. Implementar el adaptador bidireccional `VabCraftSerializer` hacia `CraftDefinitionV1` (`TECH-007`) garantizando paridad exacta con las naves JSON de Fase 1A.
4. Escribir `src/SimCore.Tests/VabPartGraphTests.cs` verificando: inserción/borrado/clonación simétrica `2×–6×`, partición multietapa, round-trip JSON v1 y benchmark `< 1,0 ms` sobre un cohete de 60 piezas.

##### Alcance
- **Qué entra (In Scope):**
  - Modelo de grafo `VabPartGraph` en `SimCore` libre de Godot.
  - Validación de conectividad, grupos de simetría radial y partición en subgrafos para *staging*.
  - Serialización bidireccional `VabPartGraph ↔ CraftDefinitionV1` (JSON v1).
  - Tests `xUnit` completos y benchmark `< 1,0 ms` (60 piezas).
- **Qué queda fuera (Out of Scope):**
  - Interfaz 3D, raycast de ratón y gizmos del editor VAB (`US-012`).
  - Pila *Undo/Redo* de UI y generador de malla de cofias (`US-013`).
  - Fusión de grafos en vuelo para Docking (Capítulo 2 `EPIC-001`).

##### Entregables
- `src/SimCore/Vab/VabPartGraph.cs`, `PartGraphNode.cs`, `VabCraftSerializer.cs`
- `src/SimCore.Tests/VabPartGraphTests.cs`

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Eliminar una pieza perteneciente a un grupo de simetría dejando copias huérfanas o IDs duplicados. | Tratar el borrado y re-parentado por `SymmetryGroupId` de forma atómica con aserción de integridad tras cada operación en `VabPartGraphTests`. |
| Divergencia entre el formato que guarda el VAB y el que carga el motor de vuelo. | Reutilizar exactamente `CraftDefinitionV1` (`TECH-007`) sin crear un segundo formato de nave. |

##### Criterios de Aceptación
- [ ] `VabPartGraphTests` valida inserción, borrado de subárboles, clonación simétrica (`2×`, `3×`, `4×`, `6×`), rechazo de ciclos y división en subgrafos conexos para desacoples múltiples.
- [ ] Un cohete construido en `VabPartGraph` exportado a JSON v1 carga directamente en `CraftSpawner` (`GodotGame`) y vuela con el mismo pipeline que las naves de Fase 1A sin adaptadores ad-hoc.
- [ ] Reconstruir el grafo y calcular masa, CoM, inercia (Steiner) y CP (Barrowman) para 60 piezas toma estrictamente `< 1,0 ms` medido en benchmark unitario.
- [ ] Round-trip `VabPartGraph → CraftDefinitionV1 → VabPartGraph` conserva al 100 % piezas, anclajes, materiales, propelentes, simetría y *staging*.

##### Verificación QA
Ejecución de `dotnet test --filter VabPartGraphTests` (incluyendo benchmark `< 1 ms`) y pruebas de integración en `QA-007`.

##### Referencias
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 3: Vab/PartGraph y Sección 4: Fase 2)`
- `docs/backlog/SPRINT_0_DETALLADO.md (Sección 5.2: Esquema CraftDefinitionV1)`

---

<a id="us-012"></a>
#### [US-012] Ensamblar cohetes multietapa en el VAB 3D con snap points, simetría radial y gestor de staging

| Campo | Valor |
| :--- | :--- |
| **ID** | `US-012` |
| **Tipo** | User Story |
| **Épica** | EP-04 — Ingeniería Modular (VAB), Materiales Core, Economía y Lanzamiento Producto 1.0 |
| **Feature** | FEAT-10 — Editor Modular VAB 3D y Calculadora de Ingeniería en Vivo |
| **Milestone / Sprint** | `M2` / Sprint 6 |
| **Prioridad / Estado** | `P0` / `Backlog` |
| **Estimación / SP** | `36 h` / `13 SP` |
| **Dependencias** | `TECH-017` |
| **Labels** | `P0-critico`, `tipo:user-story`, `fase-2`, `area:vab`, `area:ui-hud` |

##### Contexto de Negocio y Técnico
El editor modular 3D (VAB) es la interfaz donde el jugador convierte los principios físicos del simulador (Tsiolkovski, Steiner, Barrowman, Summerfield) en vehículos propios. Construirlo 100 % en C# sobre `VabPartGraph` (`TECH-017`) y el estándar de un único `RigidBody3D` compuesto garantiza que lo diseñado en el taller se traduzca fielmente a la plataforma de lanzamiento sin *wobble* ni discrepancias. `US-012` entrega el núcleo interactivo del VAB (`FEAT-10`).

##### Historia de Usuario
- **Como** diseñador de cohetes
- **Quiero** ensamblar vehículos multietapa en un taller 3D con encaje magnético, simetría radial y control de etapas
- **Para** pueda construir y modificar mis propios lanzadores con rapidez y precisión

##### Especificación Detallada
Construir la escena `src/GodotGame/Scenes/VabEditor.tscn` y sus controladores 100 % C# en `src/GodotGame/Vab/` permitiendo ensamblar cohetes multietapa completos de principio a fin y lanzarlos directamente a la plataforma.

### Flujo del usuario paso a paso
1. **Cámara y espacio del VAB:** hangar 3D iluminado con cámara orbital suave (rotar clic derecho, subir/bajar en altura `Shift+rueda` / `W`/`S`, zoom `rueda`) enfocada en el eje central del lanzador.
2. **Paleta de piezas categorizada:** panel lateral izquierdo con categorías claras (`Comando`, `Tanques`, `Motores`, `Estructural / Desacopladores`, `Aerodinámica / Cofias`, `Térmico / Aterrizaje / Control`) y tooltip con masa seca, dimensiones y coste.
3. **Encaje magnético (*Snap Points*) y colocación radial:**
   - Al arrastrar una pieza sobre el vehículo, `VabSnapController.cs` proyecta raycast desde la cámara y resalta en verde los *snap points* axiales compatibles (cercanía `< 0,4 m` en pantalla) o la superficie lateral para piezas radiales (boosters, aletas, patas, RCS).
   - Feedback visual claro: pieza fantasma verde (válida) vs roja (colisión/intersección prohibida o anclaje incompatible); rotación fina con `Q`/`E`/`W`/`S` en incrementos de `15°`/`90°`.
4. **Simetría radial (`1×`, `2×`, `3×`, `4×`, `6×`):** conmutador en barra inferior o tecla `X`; al colocar una pieza radial en `4×`, se previsualizan y confirman atómicamente las 4 copias alrededor del eje del padre y se vinculan al mismo grupo de simetría.
5. **Gestor de *Staging* (árbol derecho):** lista vertical arrastrable de etapas (`Etapa 0` lanzamiento → `Etapa N` cápsula/paracaídas), permitiendo mover motores, desacopladores, cofias y paracaídas entre etapas, añadir/eliminar etapas vacías y resaltar en 3D la pieza al pasar el cursor.
6. **Lanzamiento directo:** botón **`Lanzar`** valida el grafo (existencia de pieza de comando y al menos 1 motor), serializa a `CraftDefinitionV1` y transiciona a la escena de vuelo instanciando el vehículo como un único `RigidBody3D` compuesto.

##### Plan de Implementación
1. Crear escena `src/GodotGame/Scenes/VabEditor.tscn` con entorno de hangar limpio, cámara orbital controlada (`VabCameraController.cs`) y layout de UI 100 % C#.
2. Implementar `src/GodotGame/Vab/VabSnapController.cs` (raycast axial/radial, detección de intersección inválida, rotación de pieza, previsualización de simetría `1×/2×/3×/4×/6×`) conectado directamente a `VabPartGraph`.
3. Implementar `src/GodotGame/Vab/VabPartPaletteUi.cs` y `VabStagingTreeUi.cs` (drag & drop de iconos entre etapas, resaltado 3D en hover y sincronización automática con grupos de simetría).
4. Conectar el flujo `VAB → Plataforma de Lanzamiento` serializando el grafo a JSON v1 e instanciando un único `RigidBody3D` compuesto en `FlightScene`, probando el ensamblaje completo de un cohete de 4 etapas con 4 boosters en simetría `4×`.

##### Alcance
- **Qué entra (In Scope):**
  - Escena `VabEditor.tscn` y cámara orbital de taller 100 % C#.
  - Paleta categorizada, encaje magnético axial/radial con feedback válido/inválido y rotación de piezas.
  - Simetría radial `1×`, `2×`, `3×`, `4×`, `6×` sincronizada con el árbol de *staging*.
  - Gestor visual arrastrable de *staging* y botón *Lanzar* hacia plataforma.
- **Qué queda fuera (Out of Scope):**
  - Pila *Undo/Redo*, guardado de planos y cofias procedurales (cubiertos en `US-013`).
  - Calculadora en vivo de $\Delta v$/TWR/CG/CP y alertas de diseño (cubiertos en `US-014`).
  - Modelos `.glb` definitivos de Blender (en Sprint 6 se usan primitivas/mallas limpias; `.glb` entran en Sprint 8 `TECH-019`).

##### Entregables
- `src/GodotGame/Scenes/VabEditor.tscn`
- `src/GodotGame/Vab/VabCameraController.cs`, `VabSnapController.cs`, `VabEditorController.cs`
- `src/GodotGame/Vab/VabPartPaletteUi.cs` y `VabStagingTreeUi.cs`

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Interfaz de drag & drop de *staging* o raycast 3D interceptados erróneamente por controles UI de Godot. | Configurar estrictamente `MouseFilter` (`Ignore`/`Pass`/`Stop`) en contenedores y filtrar raycasts 3D solo cuando el cursor no está sobre paneles laterales. |
| Colisionadores de piezas montadas en simetría `6×` tocándose entre sí y provocando fuerzas internas al instanciar. | Validar distancia mínima en `VabSnapController` y recordar que todas las piezas pertenecen a un **único `RigidBody3D` compuesto**, por lo que no colisionan entre sí dentro de la misma nave. |

##### Criterios de Aceptación
- [ ] Dado el VAB abierto, Cuando el jugador arrastra tanques, motores, desacopladores y cápsula hacia *snap points* libres, Entonces las piezas encajan magnéticamente con previsualización verde/roja y se registran exactamente en `VabPartGraph`.
- [ ] Dado el modo de simetría radial `4×` (o `2×`/`3×`/`6×`) activo, Cuando el jugador acopla un booster o aleta lateral en el fuselaje, Entonces se instancian las copias simétricas exactas alrededor del eje y aparecen agrupadas en el árbol de *staging*.
- [ ] Dado un lanzador multietapa ensamblado, Cuando el jugador reordena motores y desacopladores arrastrándolos en el gestor de *staging*, Entonces el nuevo orden de encendido/separación se refleja exactamente al lanzar.
- [ ] Dado un cohete de 3–4 etapas válido en el VAB, Cuando el jugador pulsa *Lanzar*, Entonces transiciona a la plataforma instanciando el vehículo como un único `RigidBody3D` compuesto en escala `(1,1,1)` listo para despegar.

##### Verificación QA
Pruebas funcionales de ensamblaje multietapa, simetría `2×–6×`, *staging* y paso a plataforma durante `QA-007`.

##### Referencias
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 3: Vab/ y Sección 4: Fase 2 VAB Acotado)`
- `Simulador Espacial Realista en Godot.md (Sección 'Ensamblaje modular de cohetes')`

---

<a id="us-013"></a>
#### [US-013] Deshacer/rehacer cambios en el VAB, guardar planos y generar cofias procedurales

| Campo | Valor |
| :--- | :--- |
| **ID** | `US-013` |
| **Tipo** | User Story |
| **Épica** | EP-04 — Ingeniería Modular (VAB), Materiales Core, Economía y Lanzamiento Producto 1.0 |
| **Feature** | FEAT-10 — Editor Modular VAB 3D y Calculadora de Ingeniería en Vivo |
| **Milestone / Sprint** | `M2` / Sprint 6 |
| **Prioridad / Estado** | `P0` / `Backlog` |
| **Estimación / SP** | `28 h` / `8 SP` |
| **Dependencias** | `US-012` |
| **Labels** | `P0-critico`, `tipo:user-story`, `fase-2`, `area:vab` |

##### Contexto de Negocio y Técnico
Iterar un cohete lunar de 3–4 etapas sin *Undo/Redo* confiable o sin poder guardar planos genera frustración inmediata cuando un clic borra accidentalmente toda la etapa superior. Asimismo, la mecánica de oclusión aerodinámica implementada en `US-003` requiere que el jugador pueda envolver cualquier carga útil del VAB en una **cofia procedural** ajustada a su diámetro y altura. `US-013` completa la usabilidad profesional del VAB (`FEAT-10`).

##### Historia de Usuario
- **Como** jugador
- **Quiero** poder deshacer errores en el VAB, guardar mis planos y envolver cargas útiles en cofias a medida
- **Para** pueda iterar diseños complejos sin miedo a romper mi cohete y proteger mis sondas en el ascenso

##### Especificación Detallada
Implementar el subsistema de productividad del VAB en `src/SimCore/Vab/` y `src/GodotGame/Vab/`: **patrón Command para *Undo/Redo* ilimitado**, **gestor de planos JSON v1** y **generador de cofias procedurales de 2 valvas**.

### 1. Patrón Command para *Undo/Redo* (`VabCommandHistory.cs` en `SimCore`)
- Cada acción del editor (`AddPartCmd`, `RemoveSubtreeCmd`, `MoveSubtreeCmd`, `ChangeStagingCmd`, `ChangeMaterialCmd`, `ChangePropellantCmd`, `EditFairingCmd`) encapsula `Execute(graph)` y `Undo(graph)` (o captura diferencial determinista del estado del subárbol).
- Atajos `Ctrl+Z` / `Ctrl+Y` (y botones en barra superior con tooltip de la acción a deshacer/rehacer), soportando pilas profundas (`>= 100` operaciones) y regenerando limpiamente la vista 3D sin nodos huérfanos.

### 2. Gestor de Planos (`CraftBlueprintLibrary.cs`)
- Guardar plano con nombre y descripción en `user://crafts/<name>.json` usando `CraftDefinitionV1` (`TECH-007`), sobrescribir con confirmación, cargar, duplicar y eliminar planos; incluye pestaña *Planos de Referencia* con las 3 naves de Fase 1A.

### 3. Cofias Procedurales en 2 Valvas (`ProceduralFairingBuilder.cs`)
- Al colocar una base de cofia bajo la carga útil, el jugador define secciones verticales de radio/altura (perfil cilíndrico + ojiva cónica/tangente que cierra en la punta) con validación visual en verde si envuelve sin intersecar la carga útil.
- Genera dos mallas simétricas (`ArrayMesh` valva izquierda + valva derecha) y registra el volumen envolvente exacto en el `PartNodeV1` para alimentar `AeroOcclusionSolver` (`US-003`) durante el ascenso, eyectando ambas valvas lateralmente con impulso limpio en vuelo.

##### Plan de Implementación
1. Implementar `src/SimCore/Vab/VabCommandHistory.cs` y todos los comandos atómicos de edición + tests `xUnit` de secuencia aleatoria (fuzzing de 50+ operaciones mixtas *Undo/Redo* verificando igualdad bit-a-bit del grafo).
2. Implementar `src/GodotGame/Vab/CraftBlueprintLibraryUi.cs` (Guardar, Cargar, Eliminar, confirmar cambios sin guardar) respaldado por `PersistenceService` JSON v1.
3. Implementar `src/SimCore/Vab/FairingProfileGenerator.cs` (geometría de perfil, cálculo de masa seca/arrastre/volumen de oclusión) y `src/GodotGame/Vab/ProceduralFairingBuilder.cs` (construcción en 2 valvas `ArrayMesh` + colisionadores convexos limpios).
4. Conectar `ProceduralFairingBuilder` al `CraftSpawner` de vuelo verificando eyección de las 2 valvas sin golpear la carga útil y desactivación inmediata de `AeroOcclusionSolver`.

##### Alcance
- **Qué entra (In Scope):**
  - Patrón Command con `Ctrl+Z` / `Ctrl+Y` para todas las operaciones del VAB.
  - Gestor completo de guardado/carga/borrado de planos JSON v1.
  - Generador de cofias procedurales en 2 valvas integrado con `AeroOcclusionSolver` (`US-003`).
- **Qué queda fuera (Out of Scope):**
  - Tanques de diámetro/altura libremente procedurales (en Cap. 1 se usan los 3 tanques escalonados del catálogo de `TECH-018`).
  - Compartir planos online vía Steam Workshop.

##### Entregables
- `src/SimCore/Vab/VabCommandHistory.cs`, `FairingProfileGenerator.cs` y tests en `SimCore.Tests`
- `src/GodotGame/Vab/CraftBlueprintLibraryUi.cs`
- `src/GodotGame/Vab/ProceduralFairingBuilder.cs`

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Desincronización entre los nodos 3D de Godot y `VabPartGraph` tras 20+ operaciones rápidas de `Ctrl+Z` / `Ctrl+Y`. | Mantener `VabPartGraph` como única fuente de verdad y sincronizar la vista 3D mediante reconciliador determinista por `PartId` (verificado por *fuzzing* de 50+ pasos en `QA-007`). |
| Las 2 valvas de cofia se enganchan con la sonda interna al eyectarse bajo aceleración. | Aplicar impulso lateral hacia afuera perpendicular al plano de corte más una ventana de exclusión de colisión de `0,25 s` entre valvas y carga útil. |

##### Criterios de Aceptación
- [ ] Dado una secuencia de 25 o más operaciones mezcladas en el VAB (añadir pieza, simetría `4×`, borrar subárbol, reordenar *staging*, cambiar material), Cuando el jugador ejecuta `Ctrl+Z` hasta el inicio y `Ctrl+Y` hasta el final, Entonces tanto `VabPartGraph` como los nodos 3D vuelven exactamente a cada estado previo con `0` nodos huérfanos ni excepciones.
- [ ] Dado un cohete multietapa guardado como plano JSON v1, Cuando el jugador cierra el VAB y recarga el plano en una nueva sesión, Entonces todas las piezas, simetría, cofias, materiales y *staging* se restauran al 100 %.
- [ ] Dado una carga útil encerrada con cofia procedural en el VAB, Cuando el cohete atraviesa Max-Q y luego eyecta la cofia en vuelo superior, Entonces la carga queda ocluida hasta la separación y las 2 valvas se desprenden limpiamente sin dañar la carga útil.
- [ ] Dado un intento de cerrar una cofia atravesando geometría de la carga útil, Cuando el jugador traza el perfil, Entonces el VAB señala el conflicto en rojo y sugiere ensanchar el radio.

##### Verificación QA
Fuzzing de 50+ comandos *Undo/Redo* y prueba de eyección de cofias en 5 diámetros distintos durante `QA-007`.

##### Referencias
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 2.2 #5 y Sección 4: Fase 2 VAB Undo/Redo y cofias)`
- `docs/backlog/DOR_Y_DOD.md (Sección 5: Nivel 4 QA fuzzing VAB)`

---

<a id="us-014"></a>
#### [US-014] Consultar en vivo en el VAB Δv, TWR, vectores 3D de CG/CP y alertas de ingeniería

| Campo | Valor |
| :--- | :--- |
| **ID** | `US-014` |
| **Tipo** | User Story |
| **Épica** | EP-04 — Ingeniería Modular (VAB), Materiales Core, Economía y Lanzamiento Producto 1.0 |
| **Feature** | FEAT-10 — Editor Modular VAB 3D y Calculadora de Ingeniería en Vivo |
| **Milestone / Sprint** | `M2` / Sprint 6 |
| **Prioridad / Estado** | `P0` / `Backlog` |
| **Estimación / SP** | `30 h` / `8 SP` |
| **Dependencias** | `US-012`, `TECH-010` |
| **Labels** | `P0-critico`, `tipo:user-story`, `fase-2`, `area:vab`, `area:ui-hud` |

##### Contexto de Negocio y Técnico
El propósito educativo y mecánico de Explorador Espacial es que el jugador **diseñe con ingeniería real antes de lanzar**, no por ensayo y error ciego. Para ello, la calculadora del VAB debe invocar exactamente las mismas funciones de `SimCore` que corre el simulador en vuelo (`RocketMassSteiner`, `DeLavalSummerfield`, `TsiolkovskiCalc`, `BarrowmanCpCalculator`, `SimRulesConfig`) en `< 16 ms` y visualizar 3D el desplazamiento de CG lleno → CG vacío frente al CP. `US-014` cierra `FEAT-10`.

##### Historia de Usuario
- **Como** ingeniero aeroespacial jugador
- **Quiero** ver en tiempo real el Δv, TWR, centro de gravedad, centro de presión y alertas de fallo mientras construyo
- **Para** pueda calcular y corregir mi cohete con física real antes de malgastar un lanzamiento

##### Especificación Detallada
Implementar el panel **Calculadora de Ingeniería en Vivo** (`VabEngineeringCalculatorUi.cs`) y los **Marcadores 3D de Estabilidad (`VabStabilityOverlay3D.cs`)** en el VAB, 100 % en C# llamando directamente a `SimCore`.

### 1. Tabla por Etapa en Vivo (`< 16 ms` de recálculo)
- Conmutador de cuerpo de referencia (`Tierra` / `Luna`) y altitud (`Nivel del Mar 101.325 Pa` / `Vacío 0 Pa`).
- Muestra por cada etapa (y total acumulado): masa llena/seca (`kg`), fracción estructural $\varepsilon$ efectiva (incluyendo multiplicador `1:5`), **TWR** inicial/final (Tierra y Luna), **$I_{sp}$ efectivo** (`s`), **$\Delta v$** (`m/s`), duración de quemado (`s`) y coste/masa total frente al límite de plataforma.
- **Paridad 100 % garantizada (`< 0,1 %`):** ejecuta el mismo código `SimCore` que el controlador de vuelo, evitando fórmulas duplicadas.

### 2. Marcadores 3D de CG Lleno, CG Vacío y CP de Barrowman
- Botones toggle en barra inferior del VAB para mostrar directamente sobre el cohete 3D:
  - Esfera amarillo/negro **CG Lleno** (con tanques al 100 %).
  - Esfera naranja translúcida **CG Vacío** (con slider interactivo `0–100 %` de propelente de etapa para ver en vivo el desplazamiento `+6,84 m` hacia la punta al vaciarse el tanque inferior!).
  - Esfera azul **CP (Centro de Presión de Barrowman)** con lectura del **Margen Estático en calibres** (`(x_CG - x_CP) / D`, verde si `>= 1,0` calibre, amarillo `0–1`, rojo `< 0`).

### 3. Panel de Diagnóstico y Alertas Pre-Vuelo
- Detecta y explica automáticamente en español antes de pulsar *Lanzar*:
  - `TWR_TOO_LOW`: *"Etapa 0 tiene TWR terrestre < 1,0 — el cohete no despegará."*
  - `SUMMERFIELD_PAD`: *"Motor de vacío en Etapa 0 (Pe < 0,35 Pa) — riesgo de separación de flujo y fractura de campana al nivel del mar."*
  - `UNSTABLE_AERO`: *"CP delante del CG (margen estático negativo) — añadí aletas atrás o subí masa hacia la punta."*
  - `NO_TPS_OR_LEO_ONLY`: *"Sin escudo térmico (o solo LI-900): insuficiente para reentrada de retorno lunar."*
  - `NO_PARACHUTE`, `NO_CONTROL_AUTHORITY`, `BUDGET_OR_PAD_EXCEEDED`.

##### Plan de Implementación
1. Implementar `src/SimCore/Vab/VabEngineeringAnalyzer.cs` calculando por etapa masa, $\varepsilon$, $\Delta v$ (SL/Vac), TWR (Tierra/Luna), CG lleno/parcial/vacío, CP de Barrowman, margen estático y lista tipada de `VabDesignWarning`, con tests `xUnit`.
2. Implementar `src/GodotGame/Vab/VabEngineeringCalculatorUi.cs` (panel derecho colapsable con tabla por etapa, selector Tierra/Luna, selector SL/Vac, slider de vaciado de combustible `0–100 %` y lista de alertas de diagnóstico).
3. Implementar `src/GodotGame/Vab/VabStabilityOverlay3D.cs` renderizando marcadores 3D con shader *always-on-top* (sin oclusión por fuselaje) para CG Lleno, CG Vacío y CP de Barrowman.
4. Medir latencia de recálculo (`< 16 ms`) ante edición continua en un cohete de 4 etapas y contrastar numéricamente contra la telemetría en plataforma (`< 0,1 %` diferencia).

##### Alcance
- **Qué entra (In Scope):**
  - Analizador `VabEngineeringAnalyzer` en `SimCore` compartiendo 100 % de las ecuaciones con el vuelo.
  - Panel en vivo de $\Delta v$, TWR (Tierra/Luna), $I_{sp}$, masa y duración por etapa (`< 16 ms`).
  - Marcadores 3D de CG lleno, CG vacío (con slider de combustible) y CP de Barrowman + margen estático.
  - Matriz de alertas pre-vuelo en español (TWR, Summerfield, estabilidad, TPS, paracaídas, control).
- **Qué queda fuera (Out of Scope):**
  - Simulación completa de trayectoria 3D dentro del VAB (la trayectoria se planifica en vuelo/`MapView`).
  - Integración con el límite presupuestario/de rampa definitivo (se enlaza el hook ahora y se activa la economía completa en `US-017`).

##### Entregables
- `src/SimCore/Vab/VabEngineeringAnalyzer.cs` y `src/SimCore.Tests/VabEngineeringAnalyzerTests.cs`
- `src/GodotGame/Vab/VabEngineeringCalculatorUi.cs`
- `src/GodotGame/Vab/VabStabilityOverlay3D.cs`

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Discrepancia entre el $\Delta v$ reportado en el VAB y el $\Delta v$ real en plataforma por usar diferentes algoritmos de *staging*. | Usar `VabPartGraph.SplitAtDecouplers` directamente dentro de `VabEngineeringAnalyzer` para simular el consumo etapa por etapa exactamente como lo hace el vuelo. |
| Que el recálculo en vivo exceda `16 ms` al mover rápidamente una etapa entera en cohetes de 50+ piezas, causando tirones en la cámara del VAB. | Ejecutar `VabEngineeringAnalyzer` con `Span<T>` sin asignaciones en heap (`< 1 ms` verificado en `TECH-017`) y hacer *coalescing* a 1 evaluación por frame en arrastre. |

##### Criterios de Aceptación
- [ ] Dado cualquier cambio de pieza, propelente, material o *staging* en el VAB, Cuando el jugador suelta la pieza, Entonces $\Delta v$ (SL/Vac), TWR (Tierra/Luna), masa y tiempo de quemado se recalculan en `< 16 ms` y coinciden con `< 0,1 %` de diferencia respecto a los medidos al lanzar en plataforma.
- [ ] Dado los marcadores 3D activados en el VAB, Cuando el jugador arrastra el slider de propelente de `100 %` a `0 %`, Entonces observa en tiempo real el desplazamiento de la esfera CG respecto a la esfera CP de Barrowman y la actualización del margen estático en calibres.
- [ ] Dado un diseño con `TWR < 1` en etapa 0, un motor de vacío a nivel del mar (`Pe < 0,35 Pa`), CP delante del CG o cápsula sin TPS lunar, Cuando el jugador revisa el panel de diagnóstico, Entonces se muestran alertas legibles en español explicando la causa física y la acción correctiva.
- [ ] Dado un cohete bien diseñado sin errores críticos, Cuando se consultan los marcadores y la tabla, Entonces el panel confirma estado listo para lanzamiento sin falsos positivos.

##### Verificación QA
Tabla de paridad numérica `< 0,1 %` VAB vs plataforma y validación de las 6 alertas de diagnóstico durante `QA-007`.

##### Referencias
- `Simulador Espacial Realista en Godot.md (Sección 'Instrumentación de interfaz imprescindible: VAB')`
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 3: Vab/Live Δv/TWR/CG/CP)`

---

<a id="qa-007"></a>
#### [QA-007] QA Sprint 6: Fuzzing de Undo/Redo, edge cases de simetría/cofias y paridad calculadora VAB vs vuelo

| Campo | Valor |
| :--- | :--- |
| **ID** | `QA-007` |
| **Tipo** | QA Task |
| **Épica** | EP-04 — Ingeniería Modular (VAB), Materiales Core, Economía y Lanzamiento Producto 1.0 |
| **Feature** | FEAT-10 — Editor Modular VAB 3D y Calculadora de Ingeniería en Vivo |
| **Milestone / Sprint** | `M2` / Sprint 6 |
| **Prioridad / Estado** | `P0` / `Backlog` |
| **Estimación / SP** | `14 h` / `5 SP` |
| **Dependencias** | `US-013`, `US-014` |
| **Labels** | `P0-critico`, `tipo:qa`, `fase-2`, `area:qa`, `area:vab` |

##### Contexto de Negocio y Técnico
Un editor modular 3D (`FEAT-10`) es una fuente clásica de crashes por estado inconsistente (*Undo/Redo* corrupto, nodos huérfanos en simetría `6×`, cofias que explotan al eyectarse o calculadoras de $\Delta v$ que mienten al jugador). `QA-007` ejecuta pruebas de *fuzzing*, casos borde extremos y auditoría de paridad numérica antes de poblar el catálogo completo de materiales y economía en Sprint 7.

##### Especificación Detallada
Ejecutar QA exhaustiva sobre `TECH-017`, `US-012`, `US-013` y `US-014` combinando *fuzzing* automatizado en `xUnit` y pruebas exploratorias de caja negra en `VabEditor.tscn`.

### Matriz de Casos de Prueba (`QA-007`)
| ID | Área | Escenario / Entrada | Herramienta | Umbral / Resultado Esperado |
| :--- | :--- | :--- | :--- | :--- |
| **TC-01** | Fuzzing Undo/Redo | 50+ operaciones aleatorias (añadir, simetría `6×`, borrar subárbol, *staging*, material) + `Ctrl+Z`/`Ctrl+Y` total | `VabPartGraphTests` + VAB en vivo | `0` excepciones, `0` nodos huérfanos, grafo final bit-a-bit idéntico |
| **TC-02** | Edge cases Simetría | Borrar pieza raíz, borrar pieza intermedia con 6 boosters hijos, cambiar simetría `6×→2×` en vuelo de edición | `VabEditor.tscn` | Manejo limpio sin crash ni copias duplicadas en *staging* |
| **TC-03** | Cofias 5 diámetros | Generar y eyectar cofias en 5 diámetros (`1,25 m` a `5,0 m`) bajo aceleración `2 g` y en vacío | VAB + Escena vuelo | `0` auto-colisiones destructivas, oclusión `ON→OFF` verificada en los 5 casos |
| **TC-04** | Paridad VAB vs Vuelo | Comparar masa, CoM lleno/vacío, TWR SL/Vac, $I_{sp}$ y $\Delta v$ de 3 cohetes (1, 2 y 4 etapas) entre VAB y plataforma | `VabEngineeringAnalyzer` vs HUD vuelo | **Diferencia `< 0,1 %`** en todas las métricas, recálculo VAB `< 16 ms` (`< 1 ms` en `SimCore`) |
| **TC-05** | Matriz Alertas | Inducir las 6 alertas (TWR<1, Summerfield, CP>CG, sin TPS, sin paracaídas, sin control) | `VabEditor.tscn` | 6/6 alertas disparan con texto físico claro y desaparecen al corregir |
| **TC-06** | Persistencia Planos | Guardar, cerrar Godot, reabrir y cargar 3 planos complejos (incluyendo cofia + simetría `4×`) | `CraftBlueprintLibrary` | 100 % fidelidad al recargar y lanzar |
| **TC-07** | Regresión M0–M1B | `dotnet test` completo | CLI `.NET 8.0` | 100 % verde `< 1 s`, `0` regresiones |

### Plantilla de Evidencia QA (`docs/qa/QA-007_report.md`)
- Commit hash, tabla Pass/Fail `TC-01`..`TC-07`, tabla comparativa VAB vs Plataforma (`< 0,1 %`), semilla del fuzzer de 50+ comandos y cierre con `0` bugs `P0`/`P1`.

##### Plan de Implementación
1. Ejecutar `dotnet test` (incluyendo fuzzer determinista de 50+ comandos *Undo/Redo* y benchmark `< 1 ms` para 60 piezas) (`TC-01`, `TC-07`).
2. Ejecutar en `VabEditor.tscn` los casos borde destructivos de simetría, borrado de raíz e intercambio de etapas (`TC-02`) y la matriz de las 6 alertas de ingeniería (`TC-05`).
3. Construir y eyectar las 5 cofias de distintos diámetros en vuelo (`TC-03`) y comprobar guardado/carga tras reiniciar Godot (`TC-06`).
4. Construir la tabla de paridad numérica VAB vs Plataforma para 3 lanzadores (`TC-04`) y publicar `docs/qa/QA-007_report.md`.

##### Alcance
- **Qué entra (In Scope):**
  - Auditoría completa de `TECH-017`, `US-012`, `US-013` y `US-014` (`TC-01`..`TC-07`).
  - Fuzzing de 50+ operaciones *Undo/Redo* y paridad numérica VAB vs vuelo (`< 0,1 %`).
  - Reporte `docs/qa/QA-007_report.md`.
- **Qué queda fuera (Out of Scope):**
  - Pruebas de balance económico y anti-exploits de materiales (Sprint 7 `QA-008`).
  - Auditoría de modelos `.glb` definitivos (Sprint 8 `QA-009`).

##### Entregables
- `docs/qa/QA-007_report.md` con tabla de paridad numérica VAB vs vuelo y evidencia de fuzzing `TC-01`..`TC-07`

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Probar *Undo/Redo* solo con 3 pasos simples en vez de secuencias largas con simetría y *staging*. | Fijar prueba automatizada de `>= 50` comandos aleatorios con semilla reproducible tanto en `SimCore.Tests` como en sesión interactiva. |
| Omitir pruebas de separación de cofias bajo aceleración o presión dinámica real, validándolas solo en vacío estático. | Incluir en `TC-03` pruebas de eyección tanto en vacío como bajo aceleración activa de `2 g` en los 5 diámetros distintos. |

##### Criterios de Aceptación
- [ ] Secuencias de `>= 50` operaciones aleatorias *Undo/Redo* (con simetría `6×`, borrado de subárboles y reordenamiento de *staging*) terminan con `0` excepciones, `0` nodos huérfanos y estado idéntico.
- [ ] Paridad numérica `< 0,1 %` verificada entre masa, CoM, TWR y $\Delta v$ reportados en el VAB y los medidos en plataforma para cohetes de 1, 2 y 4 etapas (latencia de recálculo `< 16 ms`).
- [ ] Separación de cofias validada en 5 diámetros distintos sin auto-colisión ni fugas de oclusión.
- [ ] `docs/qa/QA-007_report.md` publicado con `TC-01`..`TC-07` en verde y `0` defectos `P0`/`P1` abiertos.

##### Verificación QA
Auto-verificado mediante evidencias adjuntas en `docs/qa/QA-007_report.md` y log de `dotnet test`.

##### Referencias
- `docs/backlog/DOR_Y_DOD.md (Sección 5: Nivel 4 QA — fuzzing VAB)`

---

<a id="tech-018"></a>
#### [TECH-018] Definir catálogo acotado de 12–15 piezas funcionales del Capítulo 1 en JSON (data-driven)

| Campo | Valor |
| :--- | :--- |
| **ID** | `TECH-018` |
| **Tipo** | Technical Issue |
| **Épica** | EP-04 — Ingeniería Modular (VAB), Materiales Core, Economía y Lanzamiento Producto 1.0 |
| **Feature** | FEAT-11 — Catálogo de 12–15 Piezas, Propelentes, Materiales Core y Economía |
| **Milestone / Sprint** | `M2` / Sprint 7 |
| **Prioridad / Estado** | `P0` / `Backlog` |
| **Estimación / SP** | `32 h` / `8 SP` |
| **Dependencias** | `TECH-017`, `TECH-005` |
| **Labels** | `P0-critico`, `tipo:tech-issue`, `fase-2`, `area:materiales`, `area:vab` |

##### Contexto de Negocio y Técnico
Uno de los recortes estratégicos clave de `INFORME_VIABILIDAD_Y_ROADMAP.md` para hacer viable el Producto 1.0 en `1.000–1.500 h` sin diluir la física aeroespacial es acotar el catálogo del Capítulo 1 a **12–15 piezas funcionales data-driven** (en lugar de 100+ piezas redundantes). Esas 12–15 piezas deben cubrir toda la curva desde un cohete sonda suborbital hasta un lanzador lunar de Ascenso Directo de 4 etapas y ser cargadas 100 % desde JSON sin valores hardcodeados. `TECH-018` construye ese catálogo en `FEAT-11`.

##### Especificación Detallada
Diseñar, calibrar e implementar la base de datos JSON **`PartCatalogV1`** (`src/GodotGame/Data/Catalog/parts_cap1.json`) y su cargador/validador en `src/SimCore/Catalog/PartCatalogService.cs` conteniendo las **15 piezas funcionales exactas** del Capítulo 1.

### Inventario exacto de las 15 piezas funcionales (Capítulo 1)
1. **`pod_crew_mk1`:** Cápsula tripulada cónica tipo Apollo/Orion (CoM desplazado hacia base para estabilidad pasiva $\alpha \approx 180^\circ$, batería integrada, RCS mínimo, coste/masa real).
2. **`tps_li900`:** Escudo térmico radiativo de losetas cerámicas `LI-900` (`0,144 g/cm³`, `1.590/1.760 K`, reutilizable, apto solo LEO).
3. **`tps_ablative`:** Escudo térmico ablativo seleccionable entre `Avcoat` (`0,50 g/cm³`, `~350 W/cm²`) y `PICA-X` (`0,26 g/cm³`, `> 1.000 W/cm²`, retorno lunar ligero).
4. **`chute_main`:** Paracaídas principal + drogues de despliegue en 2 etapas (presión/altitud de apertura y velocidad segura de ruptura).
5. **`tank_small_125`:** Tanque modular `1,25 m` (etapa superior / aterrizador; material y propelente configurables).
6. **`tank_med_250`:** Tanque modular `2,50 m` (segunda etapa / inyección TLI).
7. **`tank_large_375`:** Tanque modular `3,75 m` (primera etapa pesada).
8. **`srb_apcp_booster`:** Motor/booster sólido `APCP` (grano premezclado, alta fracción propelente, no regulable/no reiniciable, barato, ideal para despegue).
9. **`eng_sl_kerolox`:** Motor de nivel del mar (tipo Merlin/F-1 escalado, campana compacta $P_e \approx 75\text{ kPa}$, `Isp 282/311 s`, `gimbal ±6°`, seguro contra Summerfield en rampa).
10. **`eng_vac_upper`:** Motor de vacío (gran relación de expansión $P_e \approx 15\text{–}18\text{ kPa}$, selectable Kerolox `340 s` o Hydrolox tipo RL-10/J-2 `445 s`, dispara Summerfield si se enciende a nivel del mar).
11. **`eng_lander_throttle`:** Motor de alunizaje regulable profundo (`10–100 %` throttle, baja masa seca, `gimbal ±4°`, alto control en gravedad `1,625 m/s²`).
12. **`decoupler_inline`:** Desacoplador interetapa escalonable (`1,25 / 2,50 / 3,75 m` vía variante o adaptador) + impulso limpio de separación.
13. **`decoupler_radial`:** Desacoplador radial para boosters laterales con impulso de alejamiento lateral.
14. **`fairing_base` + `fin_aero_basic`:** Base de cofia procedural (`US-013`) y aleta estabilizadora aerodinámica (aportando $C_{N\alpha}$ a Barrowman).
15. **`module_rcs_rw` + `landing_leg_lunar`:** Bloque combinado RCS + rueda de reacción con saturación y pata de aterrizaje lunar desplegable.

### Reglas de arquitectura data-driven
- Cero parámetros físicos hardcodeados en scripts o `.tscn`: toda masa seca base, volumen interno ($m^3$), área de referencia, coeficiente $C_D$, anclajes, coste base, tier de desbloqueo y límites térmicos se leen desde `parts_cap1.json`.
- Validación automática en `SimCore.Tests` asegurando IDs únicos, dimensiones positivas, volumen coherente con densidades reales y capacidad comprobada de ensamblar desde un cohete sonda hasta un Ascenso Directo lunar de 4 etapas.

##### Plan de Implementación
1. Definir el esquema `PartCatalogV1` y `PartCatalogEntry` en `src/SimCore/Catalog/PartCatalogV1.cs` junto al cargador/validador `PartCatalogService.cs`.
2. Redactar y calibrar `src/GodotGame/Data/Catalog/parts_cap1.json` con las 15 piezas funcionales exactas, sus *snap points*, dimensiones, masas base, parámetros De Laval/Barrowman, costes y tiers de desbloqueo.
3. Conectar `VabPartPaletteUi` y `CraftSpawner` para poblar todas las piezas exclusivamente desde `PartCatalogService` (eliminando cualquier definición hardcodeada previa).
4. Escribir `src/SimCore.Tests/PartCatalogTests.cs` validando integridad del esquema JSON, coherencia volumen/masa, IDs únicos y pruebas constructivas de 3 vehículos completos (Suborbital, LEO 2 etapas, Ascenso Directo Lunar 4 etapas).

##### Alcance
- **Qué entra (In Scope):**
  - Catálogo JSON data-driven de 15 piezas funcionales del Capítulo 1 (`parts_cap1.json`).
  - `PartCatalogService` en `SimCore` con validación estricta de invariantes.
  - Integración completa con VAB y `CraftSpawner` sin hardcoding.
  - Suite `xUnit` validando el catálogo y 3 arquetipos completos de cohete.
- **Qué queda fuera (Out of Scope):**
  - Piezas de Capítulo 2 (puertos de Docking, hábitats TransHab, rovers, plantas ISRU — congelados hasta post `GATE-03`).
  - Modelado `.glb` de alta calidad en Blender (Sprint 8 `TECH-019`).

##### Entregables
- `src/SimCore/Catalog/PartCatalogV1.cs` y `PartCatalogService.cs`
- `src/GodotGame/Data/Catalog/parts_cap1.json`
- `src/SimCore.Tests/PartCatalogTests.cs`

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Inflación de catálogo (*scope creep*) añadiendo 30+ piezas menores que luego multiplican por 3 el trabajo de Blender en Sprint 8. | Fijar aserción en `PartCatalogTests` limitando el catálogo del Capítulo 1 a `12 <= Count <= 16` piezas funcionales esenciales. |
| Cambios de esquema en `parts_cap1.json` que rompan la carga de planos JSON v1 ya guardados (`craft_*.json`). | Mantener versionado estricto (`schemaVersion = 1`), valores por defecto seguros en campos opcionales y prueba de retrocompatibilidad en `PartCatalogTests`. |

##### Criterios de Aceptación
- [ ] `parts_cap1.json` define entre `12` y `16` piezas funcionales cargadas 100 % desde JSON sin constantes físicas hardcodeadas en escenas `.tscn` ni controladores.
- [ ] `PartCatalogTests` verifica IDs únicos, anclajes válidos, masas/volúmenes positivos y coherencia entre presión de salida $P_e$ de motores SL vs Vac.
- [ ] Usando exclusivamente piezas del catálogo, tests automatizados ensamblan y validan presupuestos físicos `1:5` para: (1) cohete sonda suborbital, (2) lanzador LEO 2 etapas y (3) lanzador de Ascenso Directo Lunar de 4 etapas.
- [ ] El VAB carga dinámicamente su paleta desde `PartCatalogService` permitiendo reemplazar o recalibrar cualquier pieza editando solo JSON.

##### Verificación QA
Tests `xUnit` en `PartCatalogTests` y verificación de carga dinámica en el VAB durante `QA-008`.

##### Referencias
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 4: Fase 2 VAB 12–15 piezas)`
- `Simulador Espacial Realista en Godot.md (Secciones de propulsión, materiales y TPS)`

---

<a id="us-015"></a>
#### [US-015] Elegir entre 3 propelentes core (APCP, Kerolox, Hydrolox) con densidades reales y boil-off criogénico

| Campo | Valor |
| :--- | :--- |
| **ID** | `US-015` |
| **Tipo** | User Story |
| **Épica** | EP-04 — Ingeniería Modular (VAB), Materiales Core, Economía y Lanzamiento Producto 1.0 |
| **Feature** | FEAT-11 — Catálogo de 12–15 Piezas, Propelentes, Materiales Core y Economía |
| **Milestone / Sprint** | `M2` / Sprint 7 |
| **Prioridad / Estado** | `P0` / `Backlog` |
| **Estimación / SP** | `30 h` / `8 SP` |
| **Dependencias** | `TECH-018`, `US-005` |
| **Labels** | `P0-critico`, `tipo:user-story`, `fase-2`, `area:materiales`, `area:simcore` |

##### Contexto de Negocio y Técnico
En cohetería real no existe un 'combustible mejor en todo': el sólido APCP es denso y barato pero no se apaga; Kerolox es denso y compacto para primeras etapas de alto empuje pero tiene $I_{sp}$ moderado; Hydrolox ofrece un $I_{sp}$ extraordinario (`~445 s` vac) pero exige tanques enormes (`0,32–0,36 g/cm³`, ~2,5× menos denso que Kerolox) y sufre evaporación criogénica severa (`~1,4 %/día` a `20,4 K`). `US-015` implementa las 3 familias de propelentes core del Capítulo 1 en `FEAT-11`.

##### Historia de Usuario
- **Como** ingeniero de propulsión jugador
- **Quiero** elegir entre sólido APCP, Kerolox e Hydrolox experimentando sus compromisos reales de densidad, Isp y boil-off
- **Para** tenga que optimizar cada etapa como en un lanzador real (ej. Kerolox abajo e Hydrolox arriba)

##### Especificación Detallada
Implementar la base de datos `propellants_cap1.json`, su simulación en `SimCore` y el selector en el VAB/vuelo para las **3 familias de propelentes core del Capítulo 1** (`APCP`, `Kerolox`, `Hydrolox`).

### Parámetros físicos exactos (`src/GodotGame/Data/Catalog/propellants_cap1.json`)
| Propelente | O/F típica | Densidad bulk (g/cm³) | Isp típico SL / Vac (s) | Almacenaje y Boil-off | Reglas operativas |
| :--- | :---: | :---: | :---: | :--- | :--- |
| **Sólido APCP** | Premezclado | `~1,75` (compacto) | `242 / 268–296` | Ambiente (`0 %/día` boil-off) | **No regulable, no apagable ni reiniciable**; curva de empuje fija hasta agotar el grano. |
| **Kerolox (LOX/RP-1)** | `2,56–2,73` | `~1,02` (`~2,5×` más denso que Hydrolox) | `282 / 311–340` | LOX a `90 K`: boil-off leve `~0,20 %/día` pasivo | Óptimo para 1.ª etapa de alto empuje y tanques compactos. |
| **Hydrolox (LOX/LH₂)** | `5,0–6,0` | `~0,34` (`0,32–0,36`) | `366 / 442–452` | LH₂ a **`20,4 K`**: boil-off severo **`~1,40 %/día`** pasivo | Exige mayor volumen de tanque (o carga menos masa por volumen) y gestión temporal en tránsito lunar. |

### Flujo de usuario y feedback
1. **En el VAB:** al cambiar el propelente de un tanque de `Kerolox` a `Hydrolox` (mismo volumen en $m^3$), la masa de propelente cae proporcionalmente a la densidad (`~0,34 / 1,02 ≈ 1/3`), el $I_{sp}$ sube y la calculadora (`US-014`) actualiza al instante masa total, TWR, $\Delta v$ y alerta si el motor acoplado no es compatible con el propelente del tanque.
2. **En vuelo (APCP):** al encender `srb_apcp_booster`, mover el acelerador (`Ctrl`/`X`) no reduce ni apaga su empuje hasta consumir el 100 % del grano; el HUD muestra el tiempo restante de combustión.
3. **En tránsito orbital (`Time Warp`):** `OrbitalEclipseBoiloffModel` (`US-005`) aplica la tasa diaria real (`0,2 %/día` LOX vs `1,4 %/día` LH₂, modulada por insolación/cono de sombra), mostrando pérdida en kg/día y alerta si el propelente proyectado al llegar a la Luna cae por debajo del nodo LOI.

##### Plan de Implementación
1. Crear `src/GodotGame/Data/Catalog/propellants_cap1.json` y `src/SimCore/Catalog/PropellantCatalog.cs` con densidades bulk, relaciones O/F, $I_{sp}$, temperaturas criogénicas, tasas de *boil-off* y banderas `Throttleable`/`Restartable`.
2. Conectar `PropellantCatalog` al cálculo de masa por volumen de tanque en `VabPartGraph` / `VabEngineeringAnalyzer` (incluyendo validación de compatibilidad tanque↔motor) y al selector de propelente del VAB.
3. Acoplar las restricciones de `APCP` (empuje fijo no apagable) al controlador de vuelo y las tasas reales de `Kerolox`/`Hydrolox` a `OrbitalEclipseBoiloffModel` (`US-005`).
4. Escribir tests `xUnit` en `SimCore.Tests/PropellantsCoreTests.cs` verificando densidades reales, imposibilidad de apagar APCP, compatibilidad motor/tanque y pérdida exacta de LH₂ en tránsito lunar de 4 días.

##### Alcance
- **Qué entra (In Scope):**
  - Las 3 familias de propelentes core del Capítulo 1: `APCP`, `Kerolox`, `Hydrolox`.
  - Cálculo real de masa por volumen de tanque, compatibilidad tanque↔motor y comportamiento no-apagable de APCP.
  - Boil-off criogénico real (LOX 90 K y LH₂ 20,4 K) acoplado al cono de sombra orbital.
- **Qué queda fuera (Out of Scope):**
  - Hipergólicos (`NTO/MMH`), Methalox (`LOX/LCH₄` con criorefrigerador 90 K) y los 5 ciclos de motor completos (Capítulo 2 `EPIC-003`).
  - Licuefacción activa ISRU en superficie lunar (Capítulo 2 `EPIC-013`).

##### Entregables
- `src/GodotGame/Data/Catalog/propellants_cap1.json`
- `src/SimCore/Catalog/PropellantCatalog.cs`
- `src/SimCore.Tests/PropellantsCoreTests.cs`
- Selector de propelente en inspector del VAB + indicadores de *boil-off* en HUD

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Tasa de *boil-off* de LH₂ demasiado castigadora para un tránsito lunar de 3–5 días, vaciando el tanque antes de aterrizar. | Calibrar `1,4 %/día` (5 días = `~6,8 %` de pérdida pasiva de LH₂), haciendo el fenómeno tangible y estratégico sin imposibilitar el Ascenso Directo. |
| Confusión del jugador cuando un tanque de igual tamaño entrega menos masa total con `Hydrolox` que con `Kerolox`. | Mostrar explícitamente en el inspector del VAB la densidad bulk (`0,34 vs 1,02 g/cm³`), el volumen interno ($m^3$) y la ganancia neta en $I_{sp}$ (`445 s vs 340 s`). |

##### Criterios de Aceptación
- [ ] Dado un tanque de volumen fijo en el VAB, Cuando el jugador cambia su propelente de `Kerolox` (`~1,02 g/cm³`) a `Hydrolox` (`~0,34 g/cm³`), Entonces la masa de propelente, la relación de masas y el $\Delta v$ se actualizan en vivo reflejando la diferencia real de densidad y volumen.
- [ ] Dado un booster sólido `APCP` encendido en plataforma, Cuando el jugador baja el acelerador a `0 %` o pulsa `X`, Entonces el booster mantiene su curva de empuje sin apagarse hasta consumir el 100 % del grano.
- [ ] Dado una etapa superior `Hydrolox` en tránsito lunar bajo *Time Warp* durante 4 días simulados, Cuando `OrbitalEclipseBoiloffModel` avanza el tiempo, Entonces el LH₂ se evapora a tasa coherente (`~1,4 %/día` modulada por insolación) y el HUD advierte la pérdida criogénica.
- [ ] Dado un tanque cargado con `Hydrolox` acoplado a un motor exclusivo de `Kerolox`, Cuando el jugador revisa el diagnóstico del VAB, Entonces aparece una alerta explícita de incompatibilidad de propelente bloqueando el encendido erróneo.

##### Verificación QA
Tests `xUnit` en `PropellantsCoreTests` y pruebas comparativas en VAB + tránsito lunar de 4 días durante `QA-008`.

##### Referencias
- `Simulador Espacial Realista en Godot.md (Sección 'Propelentes químicos, evaporación criogénica y ciclos de motor')`
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 4: Fase 2 — 3 propelentes core)`

---

<a id="us-016"></a>
#### [US-016] Seleccionar entre 4 aleaciones estructurales (304L, 301 FH, Al 2219, Al-Li 2195 + FSW) y 2 TPS

| Campo | Valor |
| :--- | :--- |
| **ID** | `US-016` |
| **Tipo** | User Story |
| **Épica** | EP-04 — Ingeniería Modular (VAB), Materiales Core, Economía y Lanzamiento Producto 1.0 |
| **Feature** | FEAT-11 — Catálogo de 12–15 Piezas, Propelentes, Materiales Core y Economía |
| **Milestone / Sprint** | `M2` / Sprint 7 |
| **Prioridad / Estado** | `P0` / `Backlog` |
| **Estimación / SP** | `32 h` / `8 SP` |
| **Dependencias** | `TECH-018`, `US-003` |
| **Labels** | `P0-critico`, `tipo:user-story`, `fase-2`, `area:materiales`, `area:vab` |

##### Contexto de Negocio y Técnico
La ciencia de materiales es el diferenciador central de Explorador Espacial: pasar de aceros inoxidables pesados (`304L`, `301 Full-Hard`) a `Aluminio 2219-T87` y finalmente a `Al-Li 2195-T8` (desbloqueando la soldadura por fricción-agitación **FSW**, ya que el Al-Li 2195 se agrieta con soldadura por fusión convencional) reduce directamente el coeficiente estructural $\varepsilon$ y desbloquea la Luna. En paralelo, el contraste entre losetas `LI-900` (LEO) y `Avcoat`/`PICA-X` (retorno lunar) hace tangible el exponente cúbico $v^3$ de Sutton-Graves. `US-016` materializa esta progresión metalúrgica en `FEAT-11`.

##### Historia de Usuario
- **Como** jugador
- **Quiero** investigar y aplicar mejores aleaciones estructurales y escudos térmicos a mis tanques y cápsulas
- **Para** sienta el impacto directo de la ciencia de materiales en la relación de masas de Tsiolkovski y en el regreso lunar

##### Especificación Detallada
Implementar `src/GodotGame/Data/Catalog/materials_cap1.json`, `MaterialCatalog.cs` en `SimCore` y el inspector de materiales del VAB permitiendo seleccionar las **4 aleaciones estructurales core** y los **2 sistemas TPS core** del Capítulo 1.

### 1. Las 4 Aleaciones Estructurales Core (propiedades reales calibradas en `1:5`)
| Aleación | Densidad (g/cm³) | Límite elástico (MPa) | Factor masa seca base | Coste relativo | Regla tecnológica real |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Acero Inox. 304L** | `8,00` | `~170` (recocido; sube en frío) | Alto (`ε_base ~0,14`) | `1,0×` (barato) | Inicial; criogénico sin fractura frágil, muy pesado → ideal solo suborbital/pruebas. |
| **Acero 301 Full-Hard** | `8,08` | `965` (rotura `1.300–1.400`) | Medio-Alto (`ε_base ~0,115`) | `1,3×` | Laminado en frío resistente; tolera oxidación hasta `820–900 °C` pero sufre recocido `> 400 °C` y no permite SSTO en 1:5. |
| **Aluminio 2219-T87** | `2,84` | `~393` (soldable arco, `55 %` retención) | Bajo (`ε_base ~0,085`) | `2,2×` | Salto a tanques ligeros criogénicos (`422 K → 20 K`); habilita lanzadores LEO 2 etapas eficientes. |
| **Al-Li 2195-T8** | `2,70` (`-5 %`) | `540–570` amb. → **`724 MPa` a 20 K** | Óptimo (`ε_base ~0,065`) | `3,8×` | **Exige desbloquear tecnología `FSW` (*Friction Stir Welding*)** porque se agrieta con soldadura por fusión; clave para Ascenso Directo lunar. |

### 2. Los 2 Sistemas TPS Core
- **Losetas cerámicas `LI-900`:** `0,144 g/cm³`, radiativo, límite `1.590 K` (múltiple) / `1.760 K` (único), ligero y barato → sobrevive LEO, **falla en retorno lunar `1:5`**.
- **Ablativo lunar (`Avcoat` / variante ultraligera `PICA-X`):** `Avcoat` (`0,50 g/cm³`, `~350 W/cm²`) y `PICA-X` (`0,26 g/cm³`, `> 1.000 W/cm²`, mayor coste) → indispensables para sobrevivir el retorno lunar `1:5` (`× 11,18`).

### 3. Flujo de Usuario en VAB
- Al hacer clic derecho o seleccionar un tanque/cápsula en el VAB, el inspector permite cambiar su aleación o clase de TPS mostrando comparativa en vivo (`Δmasa`, `Δε`, `Δcoste`, `Δv`, nota metalúrgica).
- Si el jugador selecciona `Al-Li 2195` sin haber desbloqueado `FSW`, el selector lo muestra con candado y explica: *"Requiere Soldadura por Fricción-Agitación (FSW): el Al-Li 2195 se agrieta con soldadura por fusión convencional."*.

##### Plan de Implementación
1. Crear `src/GodotGame/Data/Catalog/materials_cap1.json` y `src/SimCore/Catalog/MaterialCatalog.cs` con las propiedades mecánicas, criogénicas, térmicas, factores $\varepsilon$, costes y requisitos tecnológicos (`FSW`) de las 4 aleaciones y 2 clases TPS.
2. Acoplar `MaterialCatalog` a `VabPartGraph` y `VabEngineeringAnalyzer` multiplicando `ε_base` por `SimRulesConfig.StructuralEpsilonMultiplier` (`1:5`) y actualizando el coste de pieza y masa seca al instante.
3. Construir el panel inspector de pieza en el VAB (`VabPartInspectorUi.cs`) con selector de aleación/TPS, vista comparativa y bloqueo educativo para `Al-Li 2195` sin `FSW`.
4. Escribir tests `xUnit` en `SimCore.Tests/MaterialsCoreTests.cs` verificando la progresión de $\Delta v$ (`304L < 301 FH < Al 2219 < Al-Li 2195`), el requisito `FSW` y el contraste térmico `LI-900` vs `Avcoat`/`PICA-X`.

##### Alcance
- **Qué entra (In Scope):**
  - 4 aleaciones estructurales core (`304L`, `301 Full-Hard`, `Al 2219-T87`, `Al-Li 2195-T8` + requisito `FSW`).
  - 2 sistemas TPS core (`LI-900` LEO y ablativo lunar `Avcoat`/`PICA-X`).
  - Inspector de materiales en el VAB con recálculo instantáneo de masa seca $\varepsilon$, coste y $\Delta v$.
- **Qué queda fuera (Out of Scope):**
  - Materiales avanzados de Capítulo 2 (`Ti-6Al-4V` trampa del titanio, `CFRP`, `316L`, `Niobio C-103`, `TUFROC`/`RCC` — `EPIC-004`).
  - Texturas PBR definitivas KTX2 por aleación (Sprint 8 `TECH-020`; aquí se usa tinte/etiqueta clara temporal).

##### Entregables
- `src/GodotGame/Data/Catalog/materials_cap1.json`
- `src/SimCore/Catalog/MaterialCatalog.cs`
- `src/SimCore.Tests/MaterialsCoreTests.cs`
- `src/GodotGame/Vab/VabPartInspectorUi.cs`

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Que cambiar de `Al 2219` a `Al-Li 2195` tenga un efecto demasiado pequeño y no justifique el coste ni el desbloqueo de `FSW`. | Calibrar la ganancia de $\varepsilon$ (`~20–25 %` menos masa seca de tanque) y verificar en `MaterialsCoreTests` que aporta `>= +400–600 m/s` de $\Delta v$ en un lanzador lunar de 4 etapas. |
| Permitir mezclar `LI-900` con la cápsula sin advertencia visual clara antes de lanzar hacia la Luna, generando frustración al quemarse al final de una misión de 30 minutos. | Mostrar etiqueta clara `Solo LEO (máx. 1.760 K)` en el inspector y emitir alerta preventiva `NO_TPS_OR_LEO_ONLY` en la calculadora pre-vuelo del VAB. |

##### Criterios de Aceptación
- [ ] Dado un tanque en el VAB, Cuando el jugador cambia secuencialmente su aleación de `Acero 304L` → `Acero 301 FH` → `Al 2219-T87` → `Al-Li 2195-T8`, Entonces la masa seca $\varepsilon$ disminuye progresivamente y la calculadora del VAB muestra el incremento real de $\Delta v$ y coste en `< 16 ms`.
- [ ] Dado una campaña donde `FSW` aún no fue desbloqueada, Cuando el jugador intenta seleccionar `Al-Li 2195-T8`, Entonces el VAB bloquea su aplicación y muestra una explicación metalúrgica real sobre el agrietamiento en soldadura por fusión.
- [ ] Dado una cápsula en retorno desde LEO vs retorno desde la Luna (`1:5`), Cuando equipa `LI-900` frente a `Avcoat`/`PICA-X`, Entonces `LI-900` sobrevive LEO pero falla térmicamente en retorno lunar mientras `Avcoat` y `PICA-X` completan el regreso intactos.
- [ ] Dado el cambio de aleación en un plano guardado, Cuando se guarda y recarga el plano JSON v1, Entonces todas las selecciones de aleación y TPS se conservan exactamente.

##### Verificación QA
Tests `xUnit` en `MaterialsCoreTests` y matriz metalúrgica/térmica en VAB y vuelo durante `QA-008`.

##### Referencias
- `Simulador Espacial Realista en Godot.md (Secciones 'Materiales estructurales' y 'Sistemas de Protección Térmica')`
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 2.2 #1 y Sección 4: Fase 2 Materiales Core)`

---

<a id="us-017"></a>
#### [US-017] Gestionar presupuesto, límite de masa en plataforma y progresión por hitos de vuelo

| Campo | Valor |
| :--- | :--- |
| **ID** | `US-017` |
| **Tipo** | User Story |
| **Épica** | EP-04 — Ingeniería Modular (VAB), Materiales Core, Economía y Lanzamiento Producto 1.0 |
| **Feature** | FEAT-11 — Catálogo de 12–15 Piezas, Propelentes, Materiales Core y Economía |
| **Milestone / Sprint** | `M2` / Sprint 7 |
| **Prioridad / Estado** | `P0` / `Backlog` |
| **Estimación / SP** | `30 h` / `8 SP` |
| **Dependencias** | `US-015`, `US-016` |
| **Labels** | `P0-critico`, `tipo:user-story`, `fase-2`, `area:materiales`, `area:ui-hud` |

##### Contexto de Negocio y Técnico
Sin restricciones económicas ni límite de tonelaje en la plataforma de lanzamiento, cualquier jugador puede evadir la ciencia de materiales apilando 5.000 toneladas de boosters sólidos baratos (`APCP`) y tanques pesados de acero 304L por fuerza bruta (`INFORME_VIABILIDAD_Y_ROADMAP.md` Sección 2.2 #9). `US-017` implementa la **economía de campaña, el límite de masa en plataforma y la progresión por hitos reales de vuelo** en `FEAT-11` para que escalonar etapas e investigar `Al 2219`, `Hydrolox`, `FSW`/`Al-Li 2195` y `Avcoat`/`PICA-X` sea estratégicamente obligatorio y gratificante.

##### Historia de Usuario
- **Como** director de programa espacial jugador
- **Quiero** operar bajo un presupuesto y límite de masa en plataforma desbloqueando materiales mediante hitos reales
- **Para** investigar mejores aleaciones y escalonar bien mis cohetes sea necesario y gratificante

##### Especificación Detallada
Implementar en `src/SimCore/Campaign/` el motor de progresión y economía del Capítulo 1 (`CampaignEconomyService.cs` + `MilestoneProgressionRules.cs`) y su integración visual en el VAB y resumen de misión.

### 1. Economía y Restricción de Plataforma (Tiers 1 a 3)
- **Fondos disponibles (`FundsCredits`):** cada pieza + material + propelente suma un coste real (`CraftCostBreakdown`). Al pulsar *Lanzar*, se descuenta el coste del lanzador; si el coste excede los fondos (o existe protección anti-*soft-lock* vía contratos repetibles de satélites/pruebas + botón *Revertir*), el VAB bloquea el lanzamiento señalando el déficit exacto.
- **Límite de Masa en Plataforma (`PadMaxMassTons`):**
  - **Nivel 1 (Inicial — Suborbital/LEO):** `<= 60 t` (permite sonda y cohete LEO ligero de 2 etapas; impide fuerza bruta).
  - **Nivel 2 (Post-LEO — Sonda Lunar):** `<= 180 t` (habilita 3 etapas con `Al 2219` + `Hydrolox`).
  - **Nivel 3 (Post-Sobrevuelo/Órbita Lunar — Ascenso Directo):** `<= 420 t` (exige `Al-Li 2195` + `Hydrolox` + `Avcoat/PICA-X` para ida y vuelta tripulada; apilar solo boosters APCP rebasa el techo de `420 t` o no cierra $\Delta v$).

### 2. Árbol de Progresión por Hitos Reales de Vuelo (Cero 'puntos mágicos')
- **Inicio:** `Acero 304L`, `Acero 301 FH`, `APCP`, `Kerolox` básico, `LI-900` (Plataforma Nivel 1).
- **Hito 1 — Vuelo Suborbital (`> 70 km` 1:5 + recuperación intacta):** otorga fondos + desbloquea `Aluminio 2219-T87` y motor de vacío `Kerolox`.
- **Hito 2 — Órbita LEO estable (`Pe > 75 km` 1:5) + reentrada segura (`LI-900`):** otorga fondos + mejora a **Plataforma Nivel 2 (`180 t`)** + desbloquea `Hydrolox` (RL-10/J-2) y `Avcoat`.
- **Hito 3 — Captura en Órbita Lunar (LLO) / Sonda en superficie lunar:** otorga fondos + mejora a **Plataforma Nivel 3 (`420 t`)** + desbloquea soldadura **`FSW` (`Al-Li 2195-T8`)** y **`PICA-X`**.
- **Hito 4 — Ascenso Directo Lunar Completo (Alunizaje en Polo Sur LOLA + Retorno vivo a Tierra):** Victoria del Capítulo 1.

### 3. Protección Anti-*Soft-Lock*
- Contratos secundarios simples repetibles (p. ej. *"Lanzar satélite a LEO"*) y *Revertir a VAB* con reembolso completo garantizan que ningún jugador quede atascado en bancarrota sin salida.

##### Plan de Implementación
1. Implementar `src/SimCore/Campaign/CampaignStateV1.cs`, `MilestoneProgressionRules.cs` y `CampaignEconomyService.cs` (evaluación automática de hitos contra telemetría real de `SimCore`, límites de rampa/presupuesto y contratos anti-soft-lock).
2. Persistir `CampaignStateV1` junto a `SaveGameV1` en `PersistenceService` (retrocompatible con `schemaVersion = 1`).
3. Integrar la barra superior de campaña en el VAB (`Fondos`, `Coste del Cohete`, `Masa / Límite de Plataforma`, panel de *Hitos y Tecnologías Desbloqueadas*) bloqueando el botón *Lanzar* con mensaje exacto si se supera presupuesto o tonelaje.
4. Escribir tests `xUnit` en `SimCore.Tests/CampaignEconomyTests.cs` verificando: (a) bloqueo por presupuesto/masa, (b) secuencia completa de 4 hitos sin *soft-locks*, y (c) imposibilidad de llegar a la Luna apilando solo boosters `APCP` dentro del límite de rampa.

##### Alcance
- **Qué entra (In Scope):**
  - Sistema de fondos, coste por pieza/material/propelente y límite de masa en plataforma (Niveles 1–3).
  - Progresión automática de materiales/propelentes ligada a los 4 hitos reales de vuelo.
  - Contratos repetibles anti-*soft-lock* y bloqueo claro en VAB al exceder presupuesto o masa.
- **Qué queda fuera (Out of Scope):**
  - Banco de ensayos físicos estáticos/criogénicos completos (Capítulo 2 `EPIC-005`).
  - Economía de exportación de recursos lunares ISRU (Capítulo 2 `EPIC-013`).
  - Narrativa/guion completo de las 3 misiones tutorial guiadas (Sprint 9 `US-020`).

##### Entregables
- `src/SimCore/Campaign/CampaignStateV1.cs`, `MilestoneProgressionRules.cs`, `CampaignEconomyService.cs`
- `src/SimCore.Tests/CampaignEconomyTests.cs`
- Barra económica/rampa y panel de Hitos/Tecnologías en `src/GodotGame/Vab/`

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Jugador entra en bancarrota tras 3 lanzamientos fallidos sin poder comprar otro cohete (*soft-lock*). | Ofrecer siempre *Revertir a VAB* con reembolso 100 % y contratos básicos de prueba con adelanto de fondos si el saldo cae bajo el coste mínimo de un cohete sonda. |
| Exploit económico construyendo una torre masiva de boosters APCP baratos para llegar a la Luna. | Acoplar límite de masa de plataforma (`420 t`) con `APCP` de bajo $I_{sp}$ (`268–296 s`) y probar explícitamente este ataque en `CampaignEconomyTests` y `QA-008`. |

##### Criterios de Aceptación
- [ ] Dado un cohete cuyo coste excede los fondos disponibles o cuya masa total supera el límite de la plataforma actual (`60 t` / `180 t` / `420 t`), Cuando el jugador intenta pulsar *Lanzar* en el VAB, Entonces el lanzamiento se bloquea y un mensaje indica exactamente el exceso de coste o tonelaje.
- [ ] Dado el cumplimiento real de cada hito de vuelo (Suborbital → LEO + retorno `LI-900` → Órbita/Sonda Lunar → Ascenso Directo Lunar), Cuando finaliza la misión, Entonces `CampaignEconomyService` verifica el hito contra `SimCore`, acredita los fondos y desbloquea las tecnologías y mejoras de plataforma correspondientes.
- [ ] Dado los límites económicos y de rampa activos, Cuando un tester intenta llegar a la Luna apilando boosters sólidos `APCP` sin mejorar a `Al-Li 2195` + `Hydrolox`, Entonces el diseño rebasa el límite de masa de plataforma o resulta matemáticamente incapaz de cerrar el $\Delta v$ de ida y vuelta.
- [ ] Dado una campaña llevada al borde de la bancarrota tras fallos consecutivos, Cuando el jugador revisa sus opciones, Entonces siempre dispone de *Revertir* o contratos básicos con adelanto evitando cualquier *soft-lock*.

##### Verificación QA
Tests `xUnit` en `CampaignEconomyTests` + pruebas adversarias de balance y progresión completa durante `QA-008`.

##### Referencias
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 2.2 #9: Economía de Plataforma y Sección 4: Fase 2)`
- `docs/backlog/DOR_Y_DOD.md (Sección 5: Nivel 4 QA anti-exploits)`

---

<a id="qa-008"></a>
#### [QA-008] QA Sprint 7: Pruebas de balance económico, anti-exploits SSTO/boosters, boil-off y destrucción TPS

| Campo | Valor |
| :--- | :--- |
| **ID** | `QA-008` |
| **Tipo** | QA Task |
| **Épica** | EP-04 — Ingeniería Modular (VAB), Materiales Core, Economía y Lanzamiento Producto 1.0 |
| **Feature** | FEAT-11 — Catálogo de 12–15 Piezas, Propelentes, Materiales Core y Economía |
| **Milestone / Sprint** | `M2` / Sprint 7 |
| **Prioridad / Estado** | `P0` / `Backlog` |
| **Estimación / SP** | `14 h` / `5 SP` |
| **Dependencias** | `US-017` |
| **Labels** | `P0-critico`, `tipo:qa`, `fase-2`, `area:qa`, `area:materiales` |

##### Contexto de Negocio y Técnico
Sprint 7 (`FEAT-11`) introduce el corazón de balance del juego: 15 piezas JSON, 3 propelentes, 4 aleaciones + `FSW`, 2 sistemas TPS y economía con límite de plataforma. Un solo exploit (como un SSTO de acero o spam de boosters APCP) o un *soft-lock* económico arruina todo el arco del Producto 1.0. `QA-008` ejecuta pruebas adversarias agresivas sobre el sistema completo antes de pasar a arte 3D y audio en Sprint 8.

##### Especificación Detallada
Ejecutar la auditoría adversaria y funcional del Sprint 7 sobre `TECH-018`, `US-015`, `US-016` y `US-017`.

### Matriz de Casos de Prueba (`QA-008`)
| ID | Área | Escenario Adversario / Entrada | Herramienta | Umbral / Resultado Esperado |
| :--- | :--- | :--- | :--- | :--- |
| **TC-01** | Catálogo JSON | Validar `parts_cap1.json`, `propellants_cap1.json`, `materials_cap1.json` | `PartCatalogTests` (`xUnit`) | `12–16` piezas, `0` hardcoding, IDs/esquema 100 % válidos |
| **TC-02** | Anti-SSTO Acero | Intentar diseñar SSTO con `Acero 304L` o `301 FH` + `Kerolox`/`Hydrolox` en VAB y volarlo | VAB + Vuelo `1:5` | **Fallo garantizado** en alcanzar LEO `1:5` |
| **TC-03** | Anti-Spam APCP | Intentar alcanzar órbita lunar / retorno apilando solo boosters `APCP` baratos | VAB + `CampaignEconomyTests` | Bloqueado por límite de plataforma (`420 t`) o $\Delta v$ insuficiente |
| **TC-04** | Propelentes y Boil-off | Comparar mismo tanque en `Kerolox` vs `Hydrolox`; intentar apagar `APCP`; medir *boil-off* LH₂ 4 días | VAB + Vuelo `Time Warp` | Densidades reales, `APCP` inapagable, pérdida LH₂ `~5–6 %` en 4 días |
| **TC-05** | Metalurgia y TPS | Bloqueo `Al-Li 2195` sin `FSW`; retorno LEO con `LI-900` vs retorno lunar `LI-900` vs `Avcoat/PICA-X` | VAB + Reentrada `1:5` | Candado `FSW` activo, `LI-900` falla en retorno lunar, `Avcoat`/`PICA-X` sobreviven |
| **TC-06** | Progresión + Soft-lock | Recorrer los 4 hitos desde 0 fondos iniciales + simular 5 fallos seguidos buscando bancarrota | Campaña completa | Todos los desbloqueos exactos, `0` *soft-locks*, Ascenso Directo cierra con margen positivo |
| **TC-07** | Regresión M0–S6 | Suite completa `dotnet test` | CLI `.NET 8.0` | 100 % verde `< 1 s`, `0` regresiones |

### Plantilla de Evidencia QA (`docs/qa/QA-008_report.md`)
- Commit hash, tabla `TC-01`..`TC-07`, tabla de diseños adversarios probados y por qué fallaron, balance de fondos por hito y cierre con `0` bugs `P0`/`P1`.

##### Plan de Implementación
1. Ejecutar toda la suite `dotnet test` verificando `PartCatalogTests`, `PropellantsCoreTests`, `MaterialsCoreTests` y `CampaignEconomyTests` (`TC-01`, `TC-07`).
2. Ejecutar en el VAB y en vuelo los 2 ataques adversarios principales (`TC-02` SSTO acero y `TC-03` spam boosters APCP), documentando las cifras de $\Delta v$ y masa obtenidas.
3. Validar las propiedades de los 3 propelentes, *boil-off* de 4 días, bloqueo `FSW` y los 3 escenarios de reentrada TPS (`TC-04`, `TC-05`).
4. Jugar la progresión económica completa de Hito 1 a Hito 4 + prueba de recuperación desde bancarrota (`TC-06`) y publicar `docs/qa/QA-008_report.md`.

##### Alcance
- **Qué entra (In Scope):**
  - Pruebas adversarias de exploits (SSTO acero, spam boosters APCP, bancarrota).
  - Validación completa del catálogo JSON, propelentes, aleaciones/TPS y progresión económica.
  - Reporte `docs/qa/QA-008_report.md`.
- **Qué queda fuera (Out of Scope):**
  - Calibración fina final de campaña tras integrar tutoriales (Sprint 9 `TECH-021`).
  - Evaluación visual de assets `.glb`/KTX2 (Sprint 8 `QA-009`).

##### Entregables
- `docs/qa/QA-008_report.md` con tabla `TC-01`..`TC-07` y bitácora de intentos adversarios

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Descubrir un exploit de progresión recién en el playtest externo de Sprint 10. | Dedicar `TC-02` y `TC-03` explícitamente a intentar 'romper' las reglas del juego desde Sprint 7, ajustando `parts_cap1.json`/`rules_1to5.json` de inmediato. |
| No verificar el ciclo completo de recuperación tras bancarrota, dejando un *soft-lock* oculto para jugadores novatos que fallen 4 lanzamientos seguidos. | Incluir explícitamente en `TC-06` una simulación de 5 fallos consecutivos sin revertir verificando disponibilidad de contratos con adelanto de fondos. |

##### Criterios de Aceptación
- [ ] Los intentos adversarios de SSTO con Acero `304L`/`301 FH` y de misión lunar basada en spam de boosters `APCP` fallan sistemáticamente.
- [ ] La progresión de los 4 hitos (Suborbital → LEO → Lunar → Ascenso Directo) desbloquea tecnologías y plataformas correctamente con `0` *soft-locks* incluso tras 5 fallos seguidos.
- [ ] Validación de *boil-off* de LH₂ en tránsito de 4 días, imposibilidad de apagar APCP, bloqueo `FSW` y matriz térmica `LI-900` vs `Avcoat`/`PICA-X` aprueban al 100 %.
- [ ] `docs/qa/QA-008_report.md` cerrado con `0` defectos `P0`/`P1` abiertos.

##### Verificación QA
Auto-verificado mediante evidencias trazables en `docs/qa/QA-008_report.md` y suite `dotnet test`.

##### Referencias
- `docs/backlog/DOR_Y_DOD.md (Sección 5: Nivel 4 QA — exploits económicos/SSTO)`
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 2.2 #1 y #9)`

---

<a id="tech-019"></a>
#### [TECH-019] Modelar en Blender (.glb en Git LFS) las 12–15 piezas del VAB y plataforma de lanzamiento

| Campo | Valor |
| :--- | :--- |
| **ID** | `TECH-019` |
| **Tipo** | Technical Issue |
| **Épica** | EP-04 — Ingeniería Modular (VAB), Materiales Core, Economía y Lanzamiento Producto 1.0 |
| **Feature** | FEAT-12 — Arte 3D Hard-Surface (.glb), PBR KTX2/BC7, VFX y Audio Dinámico |
| **Milestone / Sprint** | `M2` / Sprint 8 |
| **Prioridad / Estado** | `P1` / `Backlog` |
| **Estimación / SP** | `52 h` / `13 SP` |
| **Dependencias** | `TECH-018` |
| **Labels** | `P1-alto`, `tipo:tech-issue`, `fase-2`, `area:arte-audio`, `area:godot` |

##### Contexto de Negocio y Técnico
Hasta Sprint 7 todo el simulador opera sobre cajas/cilindros funcionales para validar física, VAB y balance sin rehacer arte. En Sprint 8 (`FEAT-12`), con el catálogo de 15 piezas (`TECH-018`) congelado, corresponde reemplazar todas las primitivas por modelos *hard-surface* limpios creados en Blender LTS (`.glb` bajo Git LFS), garantizando pivotes alineados exactamente con los *snap points* de `parts_cap1.json`, colisionadores en escala `(1,1,1)` sin warnings en Jolt y animaciones funcionales de despliegue.

##### Especificación Detallada
Modelar, optimizar y exportar en Blender LTS los **15 modelos `.glb` del catálogo del Capítulo 1** más la **plataforma de lanzamiento terrestre** (torre umbilical estática, deflector de llamas y rampa), integrándolos en `src/GodotGame/Assets/Parts/` (rastreados en Git LFS).

### 1. Estándares técnicos obligatorios de modelado (`Blender LTS → Godot 4.7.2`)
- **Unidades y pivotes:** escala `1,0 = 1 metro` (`Apply All Transforms` obligatorio antes de exportar: `Scale = (1,1,1)`), eje `+Y` vertical, pivote centrado geométricamente coincidiendo con `localPositionMeters` y cada *snap point* de `parts_cap1.json` (tolerancia `< 2 mm`).
- **Presupuesto poligonal:** estética *hard-surface* aeroespacial limpia (inspirada en Saturn V / Falcon 9 / Orion): `1.500–4.000` triángulos por tanque/desacoplador/aleta, `4.000–8.000` triángulos por motor (toberas De Laval diferenciadas: campana compacta SL vs campana grande de vacío + tuberías de turbobomba) y cápsula tripulada; total de un cohete completo de 4 etapas `< 80.000` triángulos.
- **Colisionadores Jolt limpios:** cada pieza incluye un colisionador primitivo/convexo simplificado (cilindro, caja o `ConvexPolygonShape3D` con `<= 32` vértices) en escala estricta **`(1,1,1)`**, verificando `0` warnings en Jolt Physics.
- **Animaciones (`AnimationPlayer` embebidas en `.glb`):**
  - `landing_leg_lunar`: despliegue hidráulico de patas de aterrizaje (`retracted ↔ deployed`) con actualización de colisionador de pie al completar despliegue.
  - `chute_main`: despliegue en 2 fases (`drogue` → `main_canopy` inflado).
  - `eng_sl_kerolox`, `eng_vac_upper`, `eng_lander_throttle`: nodo pivote `NozzleGimbalPivot` dedicado para animar el ángulo TVC real (`±4°–6°`).
- **UVs limpias sin solapamiento** preparadas para materiales PBR en `TECH-020`.

##### Plan de Implementación
1. Instalar Blender LTS (`winget install BlenderFoundation.Blender`) y crear archivo guía de dimensiones estándar (`1,25 m`, `2,50 m`, `3,75 m`) y ejes en `art_source/blender/` (respetando Git LFS para `.blend` y `.glb`).
2. Modelar y exportar a `.glb` las 15 piezas funcionales de `parts_cap1.json` (cápsula, 2 TPS, paracaídas, 3 tanques, SRB APCP, 3 motores con `NozzleGimbalPivot`, desacopladores axial/radial, base cofia, aleta, módulo RCS/RW y pata de aterrizaje animada).
3. Modelar la plataforma de lanzamiento terrestre (rampa de hormigón, deflector de gases y torre umbilical) con colisionador plano exacto para apoyo de rampa.
4. Enlazar cada `meshScenePath` en `parts_cap1.json` con su escena `.tscn`/`.glb` importada en Godot 4.7.2, verificando pivotes, *snap points*, animaciones (`landing_leg`, `chute`, `NozzleGimbalPivot`) y `0` warnings Jolt.

##### Alcance
- **Qué entra (In Scope):**
  - 15 modelos *hard-surface* `.glb` en Git LFS correspondientes exactamente a `parts_cap1.json`.
  - Plataforma de lanzamiento terrestre `.glb`.
  - Colisionadores convexos/primitivos en escala `(1,1,1)` y animaciones de patas, paracaídas y pivote de gimbal.
- **Qué queda fuera (Out of Scope):**
  - Texturas PBR definitivas KTX2/BC7 y shader de carbonización ablativa (cubiertos en `TECH-020`).
  - Interior 3D IVA navegable de la cápsula (fuera del alcance del Producto 1.0).
  - Modelos de bases lunares, hábitats inflables o rovers (Capítulo 2).

##### Entregables
- 15 archivos `.glb` + escenas wrapper `.tscn` en `src/GodotGame/Assets/Parts/` (Git LFS)
- `src/GodotGame/Assets/Launchpad/launchpad_earth.glb`
- Actualización de referencias visuales en `src/GodotGame/Data/Catalog/parts_cap1.json`

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Abrir Blender simultáneamente con VS 2026 + Godot agotando los 16 GB de RAM de la PC. | Trabajar en sesiones separadas: modelado y exportación `.glb` con Godot/VS cerrados, luego verificación de importación en Godot. |
| Huecos visibles o solapamiento de piezas en el VAB porque el pivote exportado en Blender difiere del *snap point* en `parts_cap1.json`. | Usar una escena de auditoría automática en Godot que apila las 15 piezas secuencialmente y verifica continuidad visual sin brechas `> 2 mm`. |

##### Criterios de Aceptación
- [ ] El 100 % de las 15 piezas de `parts_cap1.json` y la plataforma de lanzamiento reemplazan los placeholders por modelos `.glb` limpios versionados en Git LFS.
- [ ] Todos los *snap points* encajan sin huecos ni penetraciones visibles (`<= 2 mm`) en el VAB y en un cohete completo de 4 etapas.
- [ ] Todos los colisionadores importados conservan `Scale == (1,1,1)` generando `0` warnings en Jolt Physics.
- [ ] Las animaciones de despliegue de patas lunares, paracaídas (2 etapas) y pivote de gimbal TVC funcionan correctamente durante el vuelo.

##### Verificación QA
Inspección visual de apilamiento de las 15 piezas, conteo de triángulos, prueba de animaciones y revisión de warnings Jolt en `QA-009`.

##### Referencias
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 4: Fase 2 y Sección 5.3 #6: Blender LTS)`
- `docs/backlog/SPRINT_0_DETALLADO.md (Sección 3.4: Git LFS para *.glb y *.blend)`

---

<a id="tech-020"></a>
#### [TECH-020] Pipeline de texturas PBR (Material Maker / Krita) en KTX2/BC7 respetando techo de 6 GB VRAM

| Campo | Valor |
| :--- | :--- |
| **ID** | `TECH-020` |
| **Tipo** | Technical Issue |
| **Épica** | EP-04 — Ingeniería Modular (VAB), Materiales Core, Economía y Lanzamiento Producto 1.0 |
| **Feature** | FEAT-12 — Arte 3D Hard-Surface (.glb), PBR KTX2/BC7, VFX y Audio Dinámico |
| **Milestone / Sprint** | `M2` / Sprint 8 |
| **Prioridad / Estado** | `P1` / `Backlog` |
| **Estimación / SP** | `30 h` / `8 SP` |
| **Dependencias** | `TECH-019`, `US-016` |
| **Labels** | `P1-alto`, `tipo:tech-issue`, `fase-2`, `area:arte-audio`, `area:shaders-vfx` |

##### Contexto de Negocio y Técnico
Para que la ciencia de materiales (`US-016`) sea legible sin leer tablas, el jugador debe distinguir a simple vista un tanque brillante de `Acero 301`, un `Aluminio 2219` mate, un `Al-Li 2195` con costura FSW o espuma naranja, losetas negras `LI-900` y un escudo ablativo `Avcoat`/`PICA-X` que se carboniza progresivamente durante la reentrada. Sin embargo, texturas 4K sin compresión VRAM desbordan rápidamente los **6 GB de VRAM** de la RTX 3050. `TECH-020` establece el pipeline PBR en **KTX2/BC7** (`FEAT-12`) con techo estricto de **`< 350 MB` VRAM**.

##### Especificación Detallada
Crear en Material Maker y/o Krita el conjunto de materiales PBR (Albedo, Roughness, Metallic, Normal, AO) para todas las aleaciones, TPS, motores, plataforma y regolito lunar, importados con compresión hardware **VRAM `KTX2 / BC7`** y mipmaps en `src/GodotGame/Assets/Materials/`.

### 1. Biblioteca de Materiales PBR Diferenciados
- **`mat_steel_304l`:** acero inoxidable satinado gris medio, soldaduras visibles.
- **`mat_steel_301_fh`:** acero laminado en frío de alta reflectividad metálica (`metallic ~0,9`, `roughness ~0,25`).
- **`mat_al_2219`:** aluminio aeroespacial blanco/gris mate con paneles remachados/soldados por arco.
- **`mat_alli_2195`:** aleación Al-Li con bandas características de costura FSW / revestimiento aislante criogénico naranja-ámbar (evocando ET Super Lightweight / SLS).
- **`mat_tps_li900`:** mosaico de losetas cerámicas negras mate con juntas finas (estilo Space Shuttle).
- **`mat_tps_ablative` (`ShaderMaterial` paramétrico):** textura base de panal `Avcoat` / carbono fenólico `PICA-X` con uniforme `ablation_progress ∈ [0.0, 1.0]` que transiciona suavemente a superficie carbonizada oscura e incandescente al absorber calor de `SuttonGravesScaled`.
- **`mat_lunar_regolith` y `mat_launchpad`:** micro-detalle triplanar/UV de regolito lunar gris polvoriento y hormigón chamuscado de plataforma.

### 2. Disciplina estricta de VRAM (`< 350 MB` para piezas en RTX 3050)
- Resolución máxima `1024×1024`–`2048×2048` en trim-sheets/atlas compartidos, empaquetando ORM (`Occlusion-Roughness-Metallic`) en una sola textura.
- 100 % de las texturas importadas en Godot 4.7.2 con `Compress Mode = VRAM Compressed (KTX2/BC7)` + `Generate Mipmaps = On`.
- Cambio dinámico de material en el VAB y en vuelo al seleccionar la aleación en `US-016`.

##### Plan de Implementación
1. Instalar Material Maker y/o Krita (`winget install KDE.Krita`) y generar los trim-sheets/materiales PBR ORM para las 4 aleaciones, 2 TPS, motores, plataforma y regolito lunar.
2. Configurar presets de importación en Godot 4.7.2 forzando `VRAM Compressed (KTX2/BC7)` + mipmaps en el 100 % de las texturas (rastreadas en Git LFS).
3. Implementar el shader `AblativeCharTPS.gdshader` modulando albedo/roughness/emissive según `ablation_progress` y temperatura superficial de `PartThermalSimulator` (`US-003`).
4. Conectar el cambio automático de material PBR en el VAB (`VabPartInspectorUi`) al cambiar aleación/TPS y auditar en RenderDoc que el total VRAM de texturas de piezas sea `< 350 MB`.

##### Alcance
- **Qué entra (In Scope):**
  - Materiales PBR completos (ORM + Normal + Albedo) para 4 aleaciones, 2 TPS, motores, plataforma y regolito.
  - Compresión estricta `KTX2/BC7` + mipmaps con techo `< 350 MB` VRAM en RenderDoc.
  - Shader dinámico de carbonización e incandescencia ablativa para `Avcoat`/`PICA-X`.
- **Qué queda fuera (Out of Scope):**
  - Texturas 4K/8K sin compresión VRAM.
  - Materiales avanzados de Capítulo 2 (`CFRP`, `Ti-6Al-4V`, `Lunamer`, `TUFROC` — `EPIC-004`/`EPIC-011`).

##### Entregables
- Texturas `.ktx2`/PBR y recursos `.tres` en `src/GodotGame/Assets/Materials/` (Git LFS)
- `src/GodotGame/Shaders/AblativeCharTPS.gdshader`
- Captura RenderDoc demostrando consumo VRAM de texturas de piezas `< 350 MB`

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Texturas importadas accidentalmente como `Lossless` o `VRAM Uncompressed` triplicando el consumo de VRAM en la RTX 3050. | Añadir script de auditoría en `QA-009` que revise todos los `.import` bajo `Assets/` asegurando `compress/mode=2` (`VRAM Compressed`) y medir en RenderDoc. |
| Inconsistencia visual de iluminación/roughness entre el hangar del VAB y la luz solar directa espacial (metales demasiado oscuros o saturados). | Calibrar los materiales PBR bajo `ACES Tonemap` usando mapas físicos de metallic/roughness validados tanto en el VAB como en órbita con *Earthshine*. |

##### Criterios de Aceptación
- [ ] Las 4 aleaciones estructurales (`304L`, `301 FH`, `Al 2219`, `Al-Li 2195`) y los 2 sistemas TPS (`LI-900`, `Avcoat/PICA-X`) se distinguen visualmente a simple vista en el VAB y en vuelo al cambiarlos en el inspector.
- [ ] El 100 % de las texturas de piezas utiliza compresión hardware `KTX2/BC7` con mipmaps y su peso acumulado en VRAM medido en RenderDoc es estrictamente `< 350 MB`.
- [ ] Durante la reentrada lunar, el escudo ablativo (`Avcoat`/`PICA-X`) exhibe transición progresiva de incandescencia y carbonización proporcional al ablativo consumido.
- [ ] La escena completa (terreno + Rayleigh/LOLA + cohete PBR 4 etapas) se mantiene `<= 4,8 GB` VRAM en RTX 3050.

##### Verificación QA
Auditoría de archivos `.import`, verificación visual de las 4 aleaciones/carbonización y medición VRAM en RenderDoc durante `QA-009`.

##### Referencias
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 5.1: RTX 3050 KTX2/BC7 y Sección 5.3 #6: Material Maker / Krita)`

---

<a id="us-018"></a>
#### [US-018] Ver plumas de motor adaptativas a la presión atmosférica y plasma de reentrada ligado a Sutton-Graves

| Campo | Valor |
| :--- | :--- |
| **ID** | `US-018` |
| **Tipo** | User Story |
| **Épica** | EP-04 — Ingeniería Modular (VAB), Materiales Core, Economía y Lanzamiento Producto 1.0 |
| **Feature** | FEAT-12 — Arte 3D Hard-Surface (.glb), PBR KTX2/BC7, VFX y Audio Dinámico |
| **Milestone / Sprint** | `M2` / Sprint 8 |
| **Prioridad / Estado** | `P1` / `Backlog` |
| **Estimación / SP** | `30 h` / `8 SP` |
| **Dependencias** | `TECH-019`, `US-003` |
| **Labels** | `P1-alto`, `tipo:user-story`, `fase-2`, `area:shaders-vfx` |

##### Contexto de Negocio y Técnico
En cohetería real, la forma y el color de la pluma de escape comunican información física instantánea: un chorro estrecho con diamantes de Mach al nivel del mar que se ensancha en una campana translúcida gigante al acercarse al vacío, y colores distintos para sólido `APCP` (humo denso + llama blanco-naranja), `Kerolox` (llama dorada brillante) e `Hydrolox` (chorro azul-violeta casi transparente). Al regresar de la Luna, la envoltura de plasma acoplada a `SuttonGravesScaled` vuelve visceral la física de reentrada. `US-018` implementa estos VFX de alto impacto dentro del presupuesto de `>= 60 FPS` en la RTX 3050 (`FEAT-12`).

##### Historia de Usuario
- **Como** jugador
- **Quiero** ver plumas de escape físicamente coherentes con la presión y plasma realista al reentrar
- **Para** el vuelo espacial transmita sensaciones visuales espectaculares e información inmediata del entorno

##### Especificación Detallada
Implementar en `src/GodotGame/Shaders/` y `src/GodotGame/Vfx/` dos sistemas visuales 100 % acoplados a los datos físicos de `SimCore`:

### 1. Plumas de Motor Adaptativas a Presión Atmosférica (`EnginePlume.gdshader` + `EnginePlumeController.cs`)
- Conos/mallas volumétricas anidadas con ruido FBM animado en GPU (sin sistemas pesados de miles de partículas CPU), alimentadas cada frame por `ambientPressurePa` (`101.325 Pa → 0 Pa`), `throttle` (`0..1`), `propellantId` y bandera `OverexpandedSeparated` (Summerfield):
  - **Nivel del mar (`101.325 Pa`):** chorro colimado y brillante con **diamantes de Mach** periódicos + columna de humo de despegue en plataforma (`AGL < 150 m`).
  - **Transición a vacío (`→ 0 Pa`):** la pluma se expande radialmente en abanico suave, pierde diamantes de Mach y aumenta translucidez conforme cae $P_a$.
  - **Diferenciación química real:** `APCP` (naranja-blanco intenso + estela de humo denso), `Kerolox` (ámbar-dorado luminoso + hollín leve), `Hydrolox` (núcleo azul pálido casi invisible en vacío) y `RCS` (pulsos cortos de gas frío blanco-grisáceo).
  - **Feedback de Summerfield:** parpadeo asimétrico turbulento en la salida de campana cuando $P_e < 0{,}35\,P_a$.

### 2. Envoltura de Plasma de Reentrada (`ReentryPlasma.gdshader` + `ReentryVfxController.cs`)
- Casco/estela orientada dinámicamente contra el vector velocidad relativa al aire (`v_air`), cuya opacidad, color (naranja → blanco-violeta en retorno lunar) y turbulencia se modulan directamente por el flujo $\dot{q}$ (`W/cm²`) de `SuttonGravesScaled` (`TECH-005`) — apareciendo suavemente sobre `~15 W/cm²` y alcanzando incandescencia plena en picos de retorno lunar (`> 150 W/cm²`), compatible con *Bloom/Tonemap* del Viewport Único Reverse-Z (`ADR-008`).

##### Plan de Implementación
1. Crear `src/GodotGame/Shaders/EnginePlume.gdshader` y `EnginePlumeController.cs` con perfiles diferenciados para `APCP`, `Kerolox`, `Hydrolox` y `RCS`, expansión continua por $P_a$, diamantes de Mach y parpadeo ante separación Summerfield.
2. Añadir emisor ligero GPU (`GPUParticles3D`) para humo de plataforma (`AGL < 150 m`) y estela sólida `APCP` con presupuesto estricto de overdraw para mantener `>= 60 FPS`.
3. Crear `src/GodotGame/Shaders/ReentryPlasma.gdshader` y `ReentryVfxController.cs` alineado al vector velocidad relativa y modulado por $\dot{q}$ de `SuttonGravesScaled`, más efecto visual sutil de condensación en Max-Q.
4. Probar escena pico (despegue con 4 boosters `APCP` + motor central `Kerolox` y reentrada lunar de alta energía) midiendo `>= 60 FPS` a `1920×1080` en RTX 3050.

##### Alcance
- **Qué entra (In Scope):**
  - Shader de pluma adaptativa SL → vacío con diamantes de Mach y perfiles `APCP` / `Kerolox` / `Hydrolox` / `RCS`.
  - Humo ligero de lanzamiento en plataforma y feedback visual de inestabilidad Summerfield.
  - Envoltura de plasma de reentrada acoplada a $\dot{q}$ de `SuttonGravesScaled`.
- **Qué queda fuera (Out of Scope):**
  - Simulación fluida volumétrica CFD en tiempo real.
  - Plumas de `Methalox` / `Hipergólicos` (se extienden en Capítulo 2 `EPIC-003` usando el mismo shader).
  - Interacción de pluma con levantamiento de polvo lunar abrasivo (Capítulo 2 `EPIC-010`).

##### Entregables
- `src/GodotGame/Shaders/EnginePlume.gdshader` y `ReentryPlasma.gdshader`
- `src/GodotGame/Vfx/EnginePlumeController.cs` y `ReentryVfxController.cs`

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Caída de FPS por *alpha overdraw* masivo cuando la cámara se acerca a 4 boosters `APCP` + humo de rampa en 1080p. | Limitar recuento/tamaño de partículas de humo, desactivar sombreado complejo en partículas y validar framerate `>= 60 FPS` en la escena pico dentro de `QA-009`. |
| Pluma de motor atravesando visualmente la etapa inferior en el instante del *staging* en caliente o desfasada del `NozzleGimbalPivot` al girar TVC. | Anclar el emisor de pluma directamente como hijo de `NozzleGimbalPivot` y atenuar/desactivar la pluma de cualquier motor ocluido por una etapa acoplada debajo. |

##### Criterios de Aceptación
- [ ] Dado un lanzamiento desde nivel del mar (`101.325 Pa`) hasta órbita (`0 Pa`), Cuando la presión atmosférica desciende, Entonces la pluma del motor transiciona suavemente de chorro colimado con diamantes de Mach a campana expandida translúcida reflejando el color real de `APCP`, `Kerolox` o `Hydrolox`.
- [ ] Dado una cápsula en reentrada terrestre desde LEO o desde la Luna, Cuando crece el flujo convectivo $\dot{q}$ de `SuttonGravesScaled`, Entonces la envoltura de plasma aparece y escala en intensidad/color proporcionalmente al calentamiento real alineada al vector velocidad.
- [ ] Dado un motor de vacío encendido indebidamente a nivel del mar (`Summerfield`), Cuando se activa la separación de flujo, Entonces la pluma muestra inestabilidad/parpadeo asimétrico acorde con la alerta del HUD.
- [ ] Dado un despegue pico (4 boosters `APCP` + núcleo `Kerolox` + humo de rampa) y una reentrada lunar a `1920×1080` en RTX 3050, Cuando se mide el rendimiento, Entonces se sostiene `>= 60 FPS` sin artefactos de *Bloom/Tonemap*.

##### Verificación QA
Pruebas visuales de ascenso SL→vacío (3 propelentes), reentrada lunar y medición de FPS a 1080p en `QA-009`.

##### Referencias
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 2.2 #7: Bloom/Tonemap en Viewport Único y Sección 4: Fase 2 VFX)`
- `docs/adr/ADR-008`

---

<a id="us-019"></a>
#### [US-019] Escuchar audio dinámico con atenuación real en vacío, viento Max-Q, staging y alarmas de ingeniería

| Campo | Valor |
| :--- | :--- |
| **ID** | `US-019` |
| **Tipo** | User Story |
| **Épica** | EP-04 — Ingeniería Modular (VAB), Materiales Core, Economía y Lanzamiento Producto 1.0 |
| **Feature** | FEAT-12 — Arte 3D Hard-Surface (.glb), PBR KTX2/BC7, VFX y Audio Dinámico |
| **Milestone / Sprint** | `M2` / Sprint 8 |
| **Prioridad / Estado** | `P2` / `Backlog` |
| **Estimación / SP** | `24 h` / `5 SP` |
| **Dependencias** | `US-018` |
| **Labels** | `P2-medio`, `tipo:user-story`, `fase-2`, `area:arte-audio` |

##### Contexto de Negocio y Técnico
En el espacio no hay medio acústico exterior: sentir cómo el rugido atronador de los motores y el silbido aerodinámico de Max-Q se apagan progresivamente al salir de la atmósfera, dejando solo el zumbido sordo transmitido por el casco y las alarmas nítidas de cabina, eleva dramáticamente la inmersión del simulador y refuerza la comprensión física del entorno. `US-019` integra el diseño sonoro dinámico en `FEAT-12`.

##### Historia de Usuario
- **Como** jugador
- **Quiero** escuchar el rugido de los motores atenuarse al llegar al vacío junto a alertas claras de cabina
- **Para** la experiencia sonora refuerce el realismo espacial y me advierta de situaciones críticas

##### Especificación Detallada
Diseñar e integrar la arquitectura de audio dinámico en Godot 4.7.2 (`src/GodotGame/Audio/FlightAudioController.cs` y `default_bus_layout.tres`) usando assets `.ogg`/`.wav` limpios (editados en Audacity, versionados en Git LFS).

### 1. Buses de Audio y Persistencia
- 4 buses independientes con controles en menú de Opciones persistidos en `user://settings.json`: **`Master`**, **`Engines` (Motores)**, **`Ambience` (Viento/Ambiente/Mecánica)** y **`Alarms` (Cabina/UI)**.

### 2. Capas Sonoras Acopladas a `SimCore`
- **Motores (`Engines`):** bucle sin costuras diferenciado por familia (`APCP` crepitación sólida, `Kerolox` rugido grave potente, `Hydrolox` siseo agudo de alta velocidad) modulado en ganancia/pitch por `throttle` y empuje.
- **Atenuación física por densidad atmosférica (`AudioEffectLowPassFilter`):** a medida que $\rho / \rho_0 \to 0$ (cruzando `0 → 70 km` en `1:5`), el bus externo reduce el corte paso-bajo (`20 kHz → 180 Hz`) y atenúa su volumen hasta el silencio espacial en vacío, dejando únicamente una capa sutil de vibración estructural interna si el motor está encendido.
- **Viento aerodinámico y Max-Q (`Ambience`):** ruido filtrado escalado dinámicamente por la presión dinámica $q$ (`kPa`), alcanzando su clímax en Max-Q y durante el plasma de reentrada.
- **Eventos mecánicos y alarmas (`Alarms`):** disparos limpios (sin clipping) para ignición, explosión pirotécnica de *staging*/cofias, despliegue de paracaídas/patas, clic de *Ground Clamps*, pulsos RCS y tonos diferenciados para `Master Caution` (Max-Q / RW saturada) y `Master Warning` (Summerfield / TPS crítico).

##### Plan de Implementación
1. Configurar `src/GodotGame/Audio/default_bus_layout.tres` con los 4 buses (`Master`, `Engines`, `Ambience`, `Alarms`), limitador anti-clipping en `Master` y `AudioEffectLowPassFilter` dinámico en el bus exterior.
2. Producir/preparar en Audacity (sin clipping, normalizados a `-3 dBFS`, loops limpios sin clics) los samples `.ogg`/`.wav` en `src/GodotGame/Assets/Audio/` (Git LFS).
3. Implementar `src/GodotGame/Audio/FlightAudioController.cs` acoplando $\rho / \rho_0$, $q$, `throttle`, eventos de *staging*/cofia/clamp y `EngineeringAlertBus` a las capas sonoras con suavizado exponencial para evitar saltos bruscos.
4. Añadir controles deslizantes de los 4 buses en el menú de configuración (`AudioSettingsUi.cs`) con guardado/carga persistente en `user://settings.json`.

##### Alcance
- **Qué entra (In Scope):**
  - 4 buses configurables persistentes (`Master`, `Engines`, `Ambience`, `Alarms`) con limitador anti-clipping.
  - Atenuación física + filtro paso-bajo proporcional a la densidad atmosférica $\rho / \rho_0 \to 0$.
  - Capas de motor (`APCP`/`Kerolox`/`Hydrolox`), viento Max-Q/reentrada, *staging*, RCS y alarmas de ingeniería.
- **Qué queda fuera (Out of Scope):**
  - Banda sonora orquestal extensa o voces grabadas (doblaje).
  - Audio 3D espacializado complejo de interiores de base lunar (Capítulo 2).

##### Entregables
- `src/GodotGame/Audio/default_bus_layout.tres` y `FlightAudioController.cs`
- `src/GodotGame/Assets/Audio/*.ogg` (Git LFS)
- Panel de ajustes de audio en `src/GodotGame/FlightUI/AudioSettingsUi.cs`

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Distorsión (*clipping*) cuando 4 boosters `APCP` + viento Max-Q + alarma suenan simultáneamente. | Colocar `AudioEffectLimiter` en el bus `Master` (`ceiling_db = -1.0`) y limitar la ganancia sumada de múltiples motores idénticos con escala logarítmica. |
| Clics audibles al pausar el juego o entrar en `Time Warp >= 5×`. | Aplicar *fade-out/fade-in* rápido (`80 ms`) al silenciar motores/viento durante pausa o *Time Warp*. |

##### Criterios de Aceptación
- [ ] Dado un cohete ascendiendo de `0 km` a `80 km` en `1:5`, Cuando la densidad atmosférica $\rho$ desciende hacia cero, Entonces el rugido exterior se filtra y atenúa progresivamente hasta el silencio espacial manteniendo audibles únicamente vibraciones internas y alarmas de cabina.
- [ ] Dado el cruce de Max-Q, el *staging*, la eyección de cofias o una alerta crítica TPS/Summerfield, Cuando ocurre cada evento físico, Entonces suena la capa correspondiente con mezcla clara y `0` clics ni *clipping*.
- [ ] Dado el menú de configuración de audio, Cuando el jugador ajusta los deslizadores de `Master`, `Motores`, `Ambiente` y `Alarmas` y reinicia el juego, Entonces cada bus responde inmediatamente y sus valores persisten.
- [ ] Dado un cambio a *Time Warp* `>= 5×` o pausa, Cuando se detiene el audio en tiempo real, Entonces realiza una transición suave sin cortes bruscos ni bucles colgados.

##### Verificación QA
Pruebas de mezcla, barrido acústico `0 → 80 km`, prueba de 4 boosters simultáneos sin clipping y persistencia de buses en `QA-009`.

##### Referencias
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 4: Fase 2 Audio y Sección 5.3 #6: Audacity)`

---

<a id="qa-009"></a>
#### [QA-009] QA Sprint 8: Auditoría visual .glb, colisionadores Jolt, VRAM KTX2 (< 350 MB), VFX >= 60 FPS y audio

| Campo | Valor |
| :--- | :--- |
| **ID** | `QA-009` |
| **Tipo** | QA Task |
| **Épica** | EP-04 — Ingeniería Modular (VAB), Materiales Core, Economía y Lanzamiento Producto 1.0 |
| **Feature** | FEAT-12 — Arte 3D Hard-Surface (.glb), PBR KTX2/BC7, VFX y Audio Dinámico |
| **Milestone / Sprint** | `M2` / Sprint 8 |
| **Prioridad / Estado** | `P1` / `Backlog` |
| **Estimación / SP** | `14 h` / `5 SP` |
| **Dependencias** | `TECH-020`, `US-018`, `US-019` |
| **Labels** | `P1-alto`, `tipo:qa`, `fase-2`, `area:qa`, `area:arte-audio`, `area:shaders-vfx` |

##### Contexto de Negocio y Técnico
Sprint 8 (`FEAT-12`) introduce el mayor salto de carga GPU/VRAM de todo el Capítulo 1: 15 modelos `.glb`, texturas PBR `KTX2/BC7`, shaders de plumas adaptativas, plasma de reentrada y audio dinámico. `QA-009` audita integralmente arte, colisionadores Jolt, VRAM en RenderDoc, framerate en escenas pico y mezcla de audio en la PC objetivo (RTX 3050 6 GB / 16 GB RAM).

##### Especificación Detallada
Ejecutar la auditoría audiovisual y de rendimiento de Sprint 8 sobre `TECH-019`, `TECH-020`, `US-018` y `US-019`.

### Matriz de Casos de Prueba (`QA-009`)
| ID | Área | Escenario / Entrada | Herramienta | Umbral / Resultado Esperado |
| :--- | :--- | :--- | :--- | :--- |
| **TC-01** | Modelos `.glb` + Jolt | Apilar las 15 piezas `.glb` en VAB y plataforma + probar patas, paracaídas y gimbal | Godot + *Visible Collision Shapes* | `0` pivotes corridos (`<= 2 mm`), `0` warnings Jolt, `Scale == (1,1,1)` |
| **TC-02** | PBR + VRAM KTX2 | Inspeccionar `.import`, distinguir 4 aleaciones/2 TPS + carbonización + captura RenderDoc | RenderDoc + script auditoría | 100 % KTX2/BC7, texturas piezas **`< 350 MB`**, escena total **`<= 4,8 GB`** |
| **TC-03** | VFX Escenas Pico | (a) Despegue 4 boosters `APCP` + `Kerolox` + humo rampa; (b) ascenso `Hydrolox` a vacío; (c) reentrada lunar plasma | Godot 4.7.2 + Profiler `1080p` | **`>= 60 FPS`** sostenidos, expansión SL→vacío y plasma Sutton-Graves coherentes |
| **TC-04** | Audio Dinámico | Ascenso `0→80 km` (atenuación vacío), Max-Q, 4 boosters, staging, alarmas, 4 buses + reinicio | Prueba auditiva + medidor dBFS | Atenuación progresiva real, `0` clipping (`< 0 dBFS`), `0` clics, persistencia OK |
| **TC-05** | Regresión M0–S7 | `dotnet test` completo + vuelo rápido con assets definitivos | CLI + Godot | 100 % verde `< 1 s`, `0` regresiones |

### Plantilla de Evidencia QA (`docs/qa/QA-009_report.md`)
- Commit hash, tabla `TC-01`..`TC-05`, captura RenderDoc desglosando VRAM de texturas (`< 350 MB`) y total (`<= 4,8 GB`), métricas de FPS en escenas pico y cierre con `0` bugs `P0`/`P1`.

##### Plan de Implementación
1. Ejecutar auditoría de modelos `.glb`, *snap points*, animaciones y *Visible Collision Shapes* sobre las 15 piezas + plataforma (`TC-01`).
2. Verificar que el 100 % de las texturas usan `KTX2/BC7` y capturar memoria VRAM en RenderDoc en el VAB y en vuelo polar/terrestre (`TC-02`).
3. Medir FPS a `1920×1080` en las escenas pico de despegue con 4 boosters y reentrada con plasma (`TC-03`).
4. Ejecutar el recorrido de audio `0 → 80 km` y pruebas de buses/persistencia (`TC-04`), correr regresión (`TC-05`) y publicar `docs/qa/QA-009_report.md`.

##### Alcance
- **Qué entra (In Scope):**
  - Auditoría completa de `TECH-019`, `TECH-020`, `US-018` y `US-019` (`TC-01`..`TC-05`).
  - Medición real de VRAM (`< 350 MB` piezas, `<= 4,8 GB` total) y FPS (`>= 60`) en RTX 3050.
- **Qué queda fuera (Out of Scope):**
  - Pruebas de tutoriales, campaña completa y *soak test* de 60 min (`QA-010` y `QA-011`).

##### Entregables
- `docs/qa/QA-009_report.md` con capturas RenderDoc, métricas FPS y tabla `TC-01`..`TC-05`

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Medir FPS solo en espacio vacío donde no hay humo ni plasma. | Medir obligatoriamente en las dos escenas de mayor carga GPU (`TC-03`: despegue con 4 boosters + humo y reentrada lunar con plasma + Rayleigh). |
| Dejar pasar texturas de debug o temporales sin comprimir (`PNG` sin VRAM compression) dentro de `Assets/`. | Ejecutar verificación automatizada sobre el 100 % de los archivos `.import` bajo `src/GodotGame/Assets/` exigiendo `KTX2/BC7` antes de aprobar `TC-02`. |

##### Criterios de Aceptación
- [ ] Las 15 piezas `.glb` y la plataforma presentan `0` pivotes desplazados (`<= 2 mm`), `0` warnings Jolt y animaciones limpias.
- [ ] RenderDoc confirma 100 % texturas de piezas en `KTX2/BC7` con peso `< 350 MB` y escena completa `<= 4,8 GB` VRAM.
- [ ] Escenas pico (4 boosters + humo en rampa y reentrada con plasma) sostienen `>= 60 FPS` a `1920×1080` en RTX 3050.
- [ ] Audio confirma atenuación real en vacío, `0` clipping/clics y persistencia de los 4 buses; `docs/qa/QA-009_report.md` cierra con `0` bugs `P0`/`P1`.

##### Verificación QA
Auto-verificado mediante evidencias adjuntas en `docs/qa/QA-009_report.md` (RenderDoc, FPS y pruebas de audio).

##### Referencias
- `docs/backlog/DOR_Y_DOD.md (Sección 5: Nivel 3 de QA)`
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 5.1: Presupuesto RTX 3050)`

---

<a id="us-020"></a>
#### [US-020] Completar 3 misiones tutorial progresivas (Suborbital/Max-Q, Órbita LEO, Ascenso Directo Lunar)

| Campo | Valor |
| :--- | :--- |
| **ID** | `US-020` |
| **Tipo** | User Story |
| **Épica** | EP-04 — Ingeniería Modular (VAB), Materiales Core, Economía y Lanzamiento Producto 1.0 |
| **Feature** | FEAT-13 — Misiones Tutorial, UX de Campaña (1:5 / 1:1) y Optimización Final |
| **Milestone / Sprint** | `M2` / Sprint 9 |
| **Prioridad / Estado** | `P0` / `Backlog` |
| **Estimación / SP** | `40 h` / `13 SP` |
| **Dependencias** | `US-014`, `US-017`, `US-018` |
| **Labels** | `P0-critico`, `tipo:user-story`, `fase-2`, `area:ui-hud` |

##### Contexto de Negocio y Técnico
Un simulador aeroespacial duro con Tsiolkovski, Barrowman, Summerfield, Sutton-Graves y cónicas parcheadas tiene una barrera de entrada empinada: sin un arco de aprendizaje progresivo integrado en el juego, los playtesters externos de Sprint 10 (`QA-012`) se bloquearán antes de llegar a órbita. `US-020` construye las **3 misiones tutorial progresivas** de la campaña del Producto 1.0 (`FEAT-13`) con verificación automática contra `SimCore`.

##### Historia de Usuario
- **Como** jugador nuevo en simuladores aeroespaciales
- **Quiero** aprender paso a paso con 3 misiones guiadas desde suborbital hasta la Luna
- **Para** pueda dominar Tsiolkovski, el VAB, las maniobras orbitales y la reentrada sin abrumarme

##### Especificación Detallada
Implementar el motor de objetivos y guía contextual (`MissionTutorialEngine.cs` en `SimCore` + overlay no intrusivo en `GodotGame`) y diseñar el guion completo de las **3 misiones encadenadas del Capítulo 1**:

### 1. Misión 1 — *"Romper la Barrera"* (Suborbital, TWR, Barrowman y Max-Q)
- **Objetivo pedagógico:** construir un cohete sonda de 1 etapa en el VAB con `TWR > 1,3`, activar marcadores 3D verificando CP detrás de CG (`>= 1` calibre), despegar reduciendo acelerador en Max-Q, superar **`70 km`** (`1:5`) y recuperar la cápsula con paracaídas.
- **Verificación `SimCore`:** `MaxAltitudeMeters >= 70_000`, `MaxQSurvived == true`, `LandedSafely == true` → desbloquea `Al 2219-T87` y motor de vacío `Kerolox`.

### 2. Misión 2 — *"Órbita y Fuego"* (2 Etapas, Giro Gravitatorio, LEO y Reentrada `LI-900`)
- **Objetivo pedagógico:** comprobar en la calculadora del VAB por qué 1 etapa de acero no llega a LEO, diseñar un lanzador de **2 etapas** (`Kerolox` + `Al 2219`, motor SL abajo + motor Vac arriba evitando Summerfield), ejecutar giro gravitatorio guiado por el `Navball3D`, circularizar en **LEO** (`Pe > 75 km` en `1:5`), ejecutar quemado retrógrado y reentrar protegido con losetas **`LI-900`**.
- **Verificación `SimCore`:** `PeriapsisMeters >= 75_000 && ApoapsisMeters < 300_000` (1 órbita) + `ReentrySurvived == true` + `LandedSafely == true` → desbloquea Plataforma Nivel 2 (`180 t`), `Hydrolox` y `Avcoat`.

### 3. Misión 3 — *"Destino: Shackleton"* (Ascenso Directo Lunar, Polo Sur LOLA y Retorno `Avcoat/PICA-X`)
- **Objetivo pedagógico:** tras un objetivo preparatorio de órbita/sonda lunar que habilita Plataforma Nivel 3 (`420 t`), `FSW` (`Al-Li 2195`) y `PICA-X`, diseñar el lanzador de **Ascenso Directo de 3–4 etapas** (`Kerolox` abajo, `Hydrolox` + `Al-Li 2195` arriba, escudo ablativo `Avcoat/PICA-X`), planificar TLI en `MapView`, acelerar a `100.000×`, capturar en LLO, **alunizar con *Ground Clamps* en el parche polar LOLA (Shackleton/C1)**, despegar de la Luna, ejecutar TEI y sobrevivir la reentrada lunar de alta energía.
- **Verificación `SimCore`:** `LandedOnMoonSouthPoleLola == true` + `ReturnedSafelyToEarth == true` → pantalla de Victoria del Capítulo 1.

### UX de Guía Contextual
- Panel colapsable de objetivos paso a paso con checkboxes que se tildan automáticamente al cumplirse en `SimCore`, sugerencias contextuales opcionales (*"Ver pista de ingeniería"*) y cero bloqueos si el jugador resuelve el objetivo con un diseño creativo válido.

##### Plan de Implementación
1. Implementar `src/SimCore/Campaign/MissionDefinition.cs` y `MissionObjectiveEvaluator.cs` evaluando condiciones físicas reales de `SimCore` para las 3 misiones (más tests `xUnit` cubriendo completitud y fallos parciales).
2. Definir las 3 misiones en `src/GodotGame/Data/Missions/campaign_cap1_missions.json` con pasos guiados en español, pistas opcionales y recompensas enlazadas a `CampaignEconomyService` (`US-017`).
3. Construir el widget colapsable `MissionTrackerHud.cs` (visible tanto en VAB como en vuelo) mostrando paso activo, progreso en vivo, botón de pista y celebración clara al completar cada hito.
4. Recorrer las 3 misiones de principio a fin validando que un jugador sin leer documentación externa entiende cada paso y que los objetivos nunca se traban si el jugador usa una trayectoria alternativa válida.

##### Alcance
- **Qué entra (In Scope):**
  - Motor declarativo de misiones/objetivos verificados contra `SimCore` (`campaign_cap1_missions.json`).
  - Las 3 misiones progresivas completas: (1) Suborbital/Max-Q, (2) LEO + `LI-900`, (3) Ascenso Directo Polo Sur LOLA + `Avcoat/PICA-X`.
  - UI no intrusiva de seguimiento, pistas opcionales y pantalla de victoria del Capítulo 1.
- **Qué queda fuera (Out of Scope):**
  - Generador procedural infinito de contratos aleatorios complejos.
  - Misiones de Base Lunar / Docking / EVA (Capítulo 2).

##### Entregables
- `src/SimCore/Campaign/MissionDefinition.cs`, `MissionObjectiveEvaluator.cs` y tests en `SimCore.Tests`
- `src/GodotGame/Data/Missions/campaign_cap1_missions.json`
- `src/GodotGame/FlightUI/MissionTrackerHud.cs`

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Tutorial excesivamente rígido que se traba si el jugador alcanza LEO a `120 km` en lugar de `100 km` exactos. | Evaluar siempre condiciones físicas por rangos abiertos válidos (ej. `Pe >= 75 km` en `1:5`) y permitir saltar/completar subpasos en orden flexible. |
| Misión 3 demasiado larga sin puntos de guardado sugeridos, haciendo que un error en el alunizaje obligue a repetir todo el ascenso terrestre. | Incluir recordatorios contextuales no intrusivos de `Quicksave (F5)` antes de TLI, antes del descenso polar y antes de la reentrada terrestre. |

##### Criterios de Aceptación
- [ ] Dado un jugador nuevo iniciando Misión 1 en una campaña limpia, Cuando sigue el tracker paso a paso en VAB y vuelo, Entonces comprende TWR, margen estático CG/CP y Max-Q, supera `70 km` y recupera la cápsula sin consultar manual externo.
- [ ] Dado un jugador ejecutando Misión 2, Cuando diseña un cohete de 2 etapas, alcanza órbita LEO estable (`Pe >= 75 km` 1:5) y reentra sano con `LI-900`, Entonces `MissionObjectiveEvaluator` verifica automáticamente el logro contra `SimCore` y desbloquea los recursos de la fase lunar.
- [ ] Dado un jugador ejecutando Misión 3 (Ascenso Directo Lunar), Cuando aluniza en el parche polar LOLA (Shackleton/C1) con *Ground Clamps*, despega de la Luna y sobrevive la reentrada terrestre con `Avcoat`/`PICA-X`, Entonces se registra la victoria completa del Capítulo 1.
- [ ] Dado un jugador que cumple el objetivo principal con un diseño válido no previsto por la pista, Cuando alcanza la condición física en `SimCore`, Entonces la misión avanza y completa sin quedarse bloqueada.

##### Verificación QA
Recorrido *happy-path* y de diseños alternativos en `QA-010`, seguido de validación con 5+ playtesters externos en `QA-012`.

##### Referencias
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 4: Fase 2 — 3 misiones tutorial)`
- `docs/backlog/DOR_Y_DOD.md (Sección 5: Nivel 5 QA — completitud sin ayuda de Misiones 1 y 2)`

---

<a id="us-021"></a>
#### [US-021] Elegir escala 1:5 o 1:1 al crear campaña, recibir diagnóstico de fallos y revertir en 1 clic

| Campo | Valor |
| :--- | :--- |
| **ID** | `US-021` |
| **Tipo** | User Story |
| **Épica** | EP-04 — Ingeniería Modular (VAB), Materiales Core, Economía y Lanzamiento Producto 1.0 |
| **Feature** | FEAT-13 — Misiones Tutorial, UX de Campaña (1:5 / 1:1) y Optimización Final |
| **Milestone / Sprint** | `M2` / Sprint 9 |
| **Prioridad / Estado** | `P1` / `Backlog` |
| **Estimación / SP** | `32 h` / `8 SP` |
| **Dependencias** | `US-020`, `US-006` |
| **Labels** | `P1-alto`, `tipo:user-story`, `fase-2`, `area:ui-hud`, `area:persistencia` |

##### Contexto de Negocio y Técnico
Para cerrar el producto a nivel comercial/Early Access, la experiencia fuera del vuelo es tan importante como la física: el jugador necesita un menú principal limpio, poder crear múltiples campañas eligiendo entre **escala `1:5` calibrada (por defecto)** y **escala `1:1` realista**, recibir un diagnóstico claro cuando su cohete falla (en lugar de una explosión muda) y volver a la plataforma o al VAB en **1 solo clic** para iterar en segundos. `US-021` completa el ciclo UX del producto (`FEAT-13`).

##### Historia de Usuario
- **Como** jugador
- **Quiero** elegir el modo de escala, entender exactamente por qué falló mi cohete y volver al VAB en un clic
- **Para** cada error se transforme en aprendizaje rápido y pueda iterar sin frustración

##### Especificación Detallada
Implementar el flujo completo de aplicación y UX de campaña en `src/GodotGame/UI/`:

### 1. Menú Principal y Gestor de Campañas (`MainMenu.tscn`, `CampaignManagerUi.cs`)
- Crear nueva campaña eligiendo: nombre, modo (`Campaña Guiada` vs `Sandbox`), y **Preset de Escala Física**:
  - **`1:5 Calibrada (Recomendado)`:** carga `rules_1to5.json` (ascensos `~3–4 min`, leyes de escalado activas).
  - **`1:1 Realista (Hardcore)`:** carga `rules_1to1.json` (Tierra `6.371 km`, LEO `7.789 m/s`, sin multiplicadores artificiales).
- Aislamiento estricto por carpeta (`user://campaigns/<campaign_id>/`) para que guardados, planos y progreso de campañas `1:5` y `1:1` jamás se mezclen.
- Menú de Opciones unificado (Resolución/VSync/Pantalla completa, buses de Audio `US-019`, sensibilidad de cámara).

### 2. Pantalla Post-Fallo con Diagnóstico Físico y *Revertir en 1 Clic* (`FlightEndReportUi.cs`)
- Al destruirse la nave o abortar vuelo, despliega inmediatamente un reporte de ingeniería con:
  - **Causa raíz exacta capturada desde `SimCore`:** `SUMMERFIELD_NOZZLE_FAILURE`, `MAX_Q_STRUCTURAL_FAILURE`, `TPS_OVERHEAT`, `ABLATOR_DEPLETED`, `HIGH_SPEED_IMPACT`, `FUEL_EXHAUSTED`.
  - **Datos medidos en el instante del fallo:** altitud, velocidad, Mach, $q$ (`kPa`), flujo térmico (`W/cm²`), temperatura TPS (`K`) y recomendación concreta en español (*"El flujo alcanzó 162 W/cm² superando el límite de LI-900 (1.760 K). Equipá un escudo ablativo Avcoat o PICA-X para retorno lunar."*).
  - **Botones de 1 clic:** **`Revertir a Plataforma`** (re-instancia el cohete al instante `T-0` sin recargar el VAB), **`Revertir al VAB`** (reembolsa el lanzamiento y abre el mismo diseño listo para corregir) y **`Cargar Quicksave (F9)`**.

##### Plan de Implementación
1. Implementar `src/SimCore/Campaign/FlightFailureDiagnostics.cs` clasificando las 6 causas raíz físicas con métricas capturadas y textos diagnósticos estructurados, más tests `xUnit`.
2. Implementar `src/GodotGame/UI/MainMenu.tscn`, `CampaignManagerUi.cs` (aislamiento de carpetas por campaña + selector `1:5` vs `1:1` cargando `SimRulesConfig` correspondiente) y `SettingsMenuUi.cs`.
3. Implementar `src/GodotGame/FlightUI/FlightEndReportUi.cs` y `FlightRevertService.cs` (snapshotting automático pre-lanzamiento para revertir a Plataforma o al VAB en 1 clic con reembolso económico limpio).
4. Probar creación y alternancia entre 2 campañas (una `1:5` y una `1:1`), inducir deliberadamente los 5 tipos de fallo verificando diagnóstico exacto y comprobar *Revertir a Plataforma* y *Revertir al VAB* sin fugas de memoria.

##### Alcance
- **Qué entra (In Scope):**
  - Menú Principal, gestión de múltiples campañas aisladas y selector de escala `1:5` vs `1:1`.
  - Menú de Opciones (video, audio, cámara).
  - Pantalla de reporte post-fallo con causa raíz física exacta y métricas medidas.
  - Acciones de 1 clic: *Revertir a Plataforma*, *Revertir al VAB* (con reembolso) y *Cargar Quicksave*.
- **Qué queda fuera (Out of Scope):**
  - Multijugador, tablas de clasificación online o sistema de logros de Steam.
  - Localización a múltiples idiomas fuera del español (arquitectura lista para futuras claves, textos en español en 1.0).

##### Entregables
- `src/SimCore/Campaign/FlightFailureDiagnostics.cs` y tests en `SimCore.Tests`
- `src/GodotGame/UI/MainMenu.tscn`, `CampaignManagerUi.cs`, `SettingsMenuUi.cs`
- `src/GodotGame/FlightUI/FlightEndReportUi.cs` y `FlightRevertService.cs`

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Fuga de memoria o estado residual de `SimRulesConfig` al volver al menú y cambiar de una campaña `1:5` a una `1:1`. | Reinicializar un contenedor de sesión limpio (`GameSessionContext`) al cargar cualquier campaña y verificar el cambio `1:5 ↔ 1:1` en `QA-010`. |
| Botón *Revertir a Plataforma* dejando residuos de partículas, audio colgado o tareas RK45 vivas del vuelo anterior. | Centralizar la limpieza en `FlightRevertService.cs` cancelando `CancellationTokenSource`, silenciando buses de audio y recargando la escena desde el snapshot limpio pre-ignición. |

##### Criterios de Aceptación
- [ ] Dado el menú de nueva campaña, Cuando el jugador elige `1:5 Calibrada` o `1:1 Realista`, Entonces se cargan las constantes planetarias, atmósfera y `SimRulesConfig` exactas sin mezclar archivos ni configuraciones entre campañas distintas.
- [ ] Dado un fallo de vuelo inducido por sobrecalentamiento TPS, separación Summerfield, exceso de Max-Q, agotamiento de combustible o impacto a alta velocidad, Cuando aparece el resumen post-fallo, Entonces informa la causa física exacta, los valores medidos y una sugerencia de ingeniería comprensible.
- [ ] Dado la pantalla de resumen o el menú de pausa en vuelo, Cuando el jugador pulsa *Revertir a Plataforma* o *Revertir al VAB*, Entonces regresa en 1 clic con el diseño intacto, reembolso de fondos correcto y cero residuos físicos.
- [ ] Dado un jugador cambiando opciones de video/audio y alternando entre 2 campañas guardadas, Cuando reinicia la aplicación, Entonces todas las campañas y preferencias se mantienen aisladas e intactas.

##### Verificación QA
Pruebas de los 5 fallos inducidos, alternancia `1:5 ↔ 1:1`, aislamiento de campañas y *Revertir 1 clic* en `QA-010`.

##### Referencias
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 2.2 #1: Escala 1:5 por defecto con opción 1:1)`
- `docs/backlog/DOR_Y_DOD.md (Sección 4.2: DoD de User Story — alertas comprensibles sin leer código)`

---

<a id="tech-021"></a>
#### [TECH-021] Calibración fina de campaña 1:5 (economía, masas secas y márgenes Δv) y congelación de balance

| Campo | Valor |
| :--- | :--- |
| **ID** | `TECH-021` |
| **Tipo** | Technical Issue |
| **Épica** | EP-04 — Ingeniería Modular (VAB), Materiales Core, Economía y Lanzamiento Producto 1.0 |
| **Feature** | FEAT-13 — Misiones Tutorial, UX de Campaña (1:5 / 1:1) y Optimización Final |
| **Milestone / Sprint** | `M2` / Sprint 9 |
| **Prioridad / Estado** | `P0` / `Backlog` |
| **Estimación / SP** | `26 h` / `8 SP` |
| **Dependencias** | `US-017`, `US-020` |
| **Labels** | `P0-critico`, `tipo:tech-issue`, `fase-2`, `area:materiales`, `area:simcore` |

##### Contexto de Negocio y Técnico
Una vez integrados el VAB, las 15 piezas, los 3 propelentes, las 4 aleaciones, la economía y las 3 misiones tutorial (`US-020`), es imprescindible realizar un pase dedicado de **calibración fina y congelación de balance** sobre los multiplicadores de campaña `1:5` (y verificación del preset `1:1`). Si Misión 3 queda demasiado fácil (+40 % $\Delta v$ de sobra) se diluye la ingeniería; si queda demasiado justa (< 1 % margen) genera frustración en jugadores nuevos. `TECH-021` congela la tabla maestra de balance del Producto 1.0 (`FEAT-13`).

##### Especificación Detallada
Auditar, ajustar y congelar todos los parámetros numéricos de `rules_1to5.json`, `rules_1to1.json`, `parts_cap1.json`, `materials_cap1.json`, `propellants_cap1.json` y recompensas de `campaign_cap1_missions.json`, blindándolos con una suite de regresión de balance en `SimCore.Tests`.

### 1. Objetivos cuantitativos de calibración (`1:5 Calibrada`)
- **Misión 1 (Suborbital):** realizable con presupuesto inicial y Plataforma Nivel 1 (`<= 60 t`) usando `Acero 304L`/`301` + `APCP`/`Kerolox` con margen holgado (`~15 %`).
- **Misión 2 (LEO + `LI-900`):** 1 etapa de acero **sigue siendo imposible**; 2 etapas con `Al 2219` + `Kerolox` cierran con margen `~8–12 %` dentro de `<= 60 t`.
- **Misión 3 (Ascenso Directo Polo Sur LOLA + Retorno):** lanzador bien diseñado de 3–4 etapas (`Kerolox` S1/S2 + `Hydrolox` S3/S4 + `Al-Li 2195` + `Avcoat`/`PICA-X`) dentro de Plataforma Nivel 3 (`<= 420 t`) cierra la misión redonda con **`5–10 %` de margen neto de $\Delta v$** (tolerando errores humanos moderados de pilotaje sin regalar la misión).
- **Economía:** los premios de Misión 1 y Misión 2 financian confortablemente `2–3` intentos reales de la siguiente misión sin *grinding* tedioso.

### 2. Verificación del Preset `1:1 Realista`
- Confirmar que `rules_1to1.json` mantiene radios reales (`6.371 km` / `1.737,4 km`), atmósfera sin compresión (`1,00×`), $\varepsilon$ sin penalización (`1,00×`) y Sutton-Graves `1,00×`, validado en tests básicos de ascenso y TLI.

### 3. Congelación y Documentación
- Documentar la tabla definitiva de balance en `docs/BALANCE_V1_0.md` y blindarla con `FrozenBalanceV1Tests.cs` en `SimCore.Tests`.

##### Plan de Implementación
1. Jugar las 3 misiones completas desde campaña limpia midiendo $\Delta v$ real gastado por fase, pérdidas gravitatorias/arrastre, *boil-off* real y coste en fondos.
2. Ajustar fino `StructuralEpsilonMultiplier`, masas secas base, costes de catálogo y recompensas en los JSON hasta situar el margen neto de Misión 3 en `5–10 %` manteniendo `SSTO` y spam `APCP` imposibles.
3. Ejecutar pruebas de humo en preset `1:1 Realista` validando parámetros atmosféricos, orbitales y de ascenso.
4. Escribir `src/SimCore.Tests/FrozenBalanceV1Tests.cs` fijando aserciones sobre la tabla congelada y documentar el resultado final en `docs/BALANCE_V1_0.md`.

##### Alcance
- **Qué entra (In Scope):**
  - Calibración fina de `rules_1to5.json`, catálogo de piezas/materiales/propelentes y economía de las 3 misiones.
  - Validación básica del preset `1:1 Realista`.
  - Congelación mediante `FrozenBalanceV1Tests.cs` y documentación `docs/BALANCE_V1_0.md`.
- **Qué queda fuera (Out of Scope):**
  - Agregar nuevas piezas o mecánicas de juego fuera del catálogo congelado.
  - Balance del Capítulo 2 (Base Lunar, ECLSS, ISRU).

##### Entregables
- Archivos JSON calibrados y congelados en `src/GodotGame/Data/`
- `src/SimCore.Tests/FrozenBalanceV1Tests.cs`
- `docs/BALANCE_V1_0.md`

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Tocar masas secas en este pase y romper inadvertidamente algún test de `ScalingLaws1To5Tests` o la imposibilidad de SSTO. | Correr toda la suite `dotnet test` tras cada ajuste asegurando que las invariantes anti-SSTO y anti-LI900 lunar se mantienen en verde. |
| Ajustar el balance únicamente para un jugador experto que ejecuta giros gravitatorios óptimos al grado, dejando Misión 3 frustrante para jugadores promedio. | Calibrar el margen objetivo de Misión 3 en `5–10 %` sobre un vuelo manual imperfecto realista (no sobre un óptimo matemático teórico). |

##### Criterios de Aceptación
- [ ] Las 3 misiones de la campaña `1:5` se completan de punta a punta con diseños realistas, cerrando Misión 3 (Ascenso Directo Lunar) con margen neto de `5–10 %` $\Delta v$ dentro del límite de `420 t` y presupuesto.
- [ ] Los intentos de SSTO de acero y llegada lunar solo con boosters `APCP` siguen bloqueados/inviables tras el ajuste fino.
- [ ] `FrozenBalanceV1Tests.cs` protege todos los multiplicadores y umbrales congelados dentro de `SimCore.Tests` (`dotnet test` en verde `< 1 s`).
- [ ] Preset `1:1 Realista` está validado en tests básicos de atmósfera, ascenso y TLI sin errores de configuración y `docs/BALANCE_V1_0.md` está publicado.

##### Verificación QA
Ejecución de `FrozenBalanceV1Tests` y validación en campaña `1:5` y `1:1` durante `QA-010`.

##### Referencias
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 2.2 #1 y #9)`
- `docs/backlog/SPRINT_0_DETALLADO.md (Sección 4: Tabla de calibración 1:5)`

---

<a id="tech-022"></a>
#### [TECH-022] Optimizar CPU/GC .NET (VS 2026 Diagnostic Tools) y VRAM para 60 FPS estables en RTX 3050 / 16 GB RAM

| Campo | Valor |
| :--- | :--- |
| **ID** | `TECH-022` |
| **Tipo** | Technical Issue |
| **Épica** | EP-04 — Ingeniería Modular (VAB), Materiales Core, Economía y Lanzamiento Producto 1.0 |
| **Feature** | FEAT-13 — Misiones Tutorial, UX de Campaña (1:5 / 1:1) y Optimización Final |
| **Milestone / Sprint** | `M2` / Sprint 9 |
| **Prioridad / Estado** | `P1` / `Backlog` |
| **Estimación / SP** | `22 h` / `5 SP` |
| **Dependencias** | `US-018`, `US-021` |
| **Labels** | `P1-alto`, `tipo:tech-issue`, `fase-2`, `area:godot`, `area:simcore` |

##### Contexto de Negocio y Técnico
Al sumar terreno Cube-Sphere, LOLA + Horizon-Map, Rayleigh, VAB, UI 100 % C#, modelos `.glb`, PBR KTX2 y VFX, suelen acumularse micro-asignaciones en el heap `.NET` (que disparan pausas GC Gen2 de `15–40 ms`) y sobreconsumos de VRAM o CPU. `TECH-022` ejecuta un pase sistemático de perfilado y optimización en la PC objetivo (Ryzen 5 5500, 16 GB RAM, RTX 3050 6 GB) antes de entrar a la fase Release Candidate (`Sprint 10`).

##### Especificación Detallada
Ejecutar una campaña estructurada de perfilado y optimización CPU, GC `.NET` y GPU/VRAM utilizando **Visual Studio 2026 Diagnostic Tools** (`dotnet-trace` / Memory Usage), **RenderDoc** y el profiler de Godot 4.7.2.

### Focos obligatorios de optimización
1. **Cero pausas GC Gen2 en vuelo activo (10 min continuos):**
   - Auditar con VS 2026 Diagnostic Tools / `dotnet-trace` todos los hot-paths (`_PhysicsProcess`, `_IntegrateForces`, `PlanetQuadtreeLOD.Update`, `TelemetryHUD`, `Navball3DController`, `PatchedConicsRenderer`).
   - Eliminar boxing de structs, LINQ en bucles por frame, listas temporales sin `ArrayPool`/reutilización y concatenaciones de strings en HUD.
2. **Frame pacing `>= 60 FPS` (`p99 < 20 ms`) a `1920×1080` en RTX 3050:**
   - Perfilar draw calls, overdraw de plumas/plasma, coste de `RayleighAtmosphere` y `LunarHorizonTerrain`, y tiempos BVH de `TerrainColliderStreamer`.
   - Optimizar LOD/culling de la plataforma de lanzamiento y reciclar buffers `PackedVector3Array` cuando sea posible.
3. **Techo estricto de memoria (`VRAM <= 4,8 GB`, `RAM proceso <= 5,0 GB`):**
   - Auditar la descarga efectiva de recursos al transicionar `VAB ↔ Vuelo ↔ Menú` y `Tierra ↔ Luna (tiles LOLA)` garantizando `0` fugas acumulativas.

##### Plan de Implementación
1. Capturar línea base de 10 min de vuelo continuo (despegue → LEO → TLI → Polo Sur LOLA → reentrada) con VS 2026 Diagnostic Tools (GC Gen0/1/2 + CPU Hot Path) y RenderDoc (VRAM + GPU passes).
2. Eliminar los top-10 asignadores en heap detectados en hot-paths (sustituyendo LINQ/closures/arrays temporales por spans, structs y buffers preasignados).
3. Optimizar los pases GPU y CPU más costosos identificados en la línea base hasta situar `p99 frame time < 20 ms` (`>= 60 FPS` estables) en RTX 3050 a 1080p.
4. Ejecutar segunda captura de validación de 10 min confirmando `0` pausas GC Gen2, `VRAM <= 4,8 GB` y `RAM <= 5,0 GB`, documentando antes/después en `docs/PERF_OPTIMIZATION_REPORT.md`.

##### Alcance
- **Qué entra (In Scope):**
  - Perfilado y eliminación de asignaciones GC en hot-paths C# (`SimCore` y `GodotGame`).
  - Optimización de frame pacing (`>= 60 FPS`, `p99 < 20 ms`) y presupuesto VRAM/RAM en RTX 3050 / 16 GB RAM.
  - Verificación de ausencia de fugas al cambiar de escena (`VAB ↔ Vuelo ↔ Menú`).
- **Qué queda fuera (Out of Scope):**
  - Reescritura de subsistemas en C++ GDExtension (innecesaria salvo cuello de botella imposible en C#, lo cual no aplica según `ADR-001`).
  - Soporte de resoluciones 4K nativas o trazado de rayos hardware.

##### Entregables
- Commits de optimización CPU/GC/VRAM sobre `src/SimCore/` y `src/GodotGame/`
- `docs/PERF_OPTIMIZATION_REPORT.md` con métricas antes/después (FPS, `p99`, GC Gen0/1/2, VRAM, RAM)

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Optimizaciones prematuras o agresivas que introduzcan regresiones físicas o errores de estado en buffers reutilizados. | Correr toda la suite `dotnet test` y las pruebas funcionales de vuelo tras cada optimización, respaldado por `QA-010`. |
| Optimizar únicamente el vuelo en vacío ignorando los picos de CPU/GC durante el streaming de colisionadores LOLA en descenso polar. | Ejecutar el perfilado de 10 minutos cubriendo explícitamente descenso sobre Shackleton, `MapView` con arrastre de maniobras y despegue con 4 boosters. |

##### Criterios de Aceptación
- [ ] Una sesión continua de 10 minutos cubriendo despegue, órbita, Polo Sur LOLA y reentrada sostiene `>= 60 FPS` con **`p99 < 20 ms`** a `1920×1080` en NVIDIA RTX 3050.
- [ ] Visual Studio 2026 Diagnostic Tools / `dotnet-trace` confirma **`0` pausas GC Gen2** durante los 10 minutos de vuelo activo.
- [ ] Pico medido de VRAM `<= 4,8 GB` y pico de RAM del proceso `<= 5,0 GB`, retornando a valores estables tras 5 ciclos `VAB → Vuelo → Menú`.
- [ ] `docs/PERF_OPTIMIZATION_REPORT.md` documenta comparativa medible antes/después y `dotnet test` sigue 100 % verde `< 1 s`.

##### Verificación QA
Auditoría independiente de perfiles VS 2026 Diagnostic Tools, RenderDoc y frame pacing durante `QA-010`.

##### Referencias
- `docs/backlog/DOR_Y_DOD.md (Sección 4.1: Presupuesto de hardware objetivo)`
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 5.1: Hardware objetivo RTX 3050 / 16 GB RAM)`

---

<a id="qa-010"></a>
#### [QA-010] QA Sprint 9: Validación de 3 misiones tutorial, flujos de fallo, preset 1:1 y perfilado GC Gen2

| Campo | Valor |
| :--- | :--- |
| **ID** | `QA-010` |
| **Tipo** | QA Task |
| **Épica** | EP-04 — Ingeniería Modular (VAB), Materiales Core, Economía y Lanzamiento Producto 1.0 |
| **Feature** | FEAT-13 — Misiones Tutorial, UX de Campaña (1:5 / 1:1) y Optimización Final |
| **Milestone / Sprint** | `M2` / Sprint 9 |
| **Prioridad / Estado** | `P0` / `Backlog` |
| **Estimación / SP** | `14 h` / `5 SP` |
| **Dependencias** | `TECH-021`, `TECH-022` |
| **Labels** | `P0-critico`, `tipo:qa`, `fase-2`, `area:qa`, `area:ui-hud` |

##### Contexto de Negocio y Técnico
Sprint 9 cierra la última etapa de construcción funcional del Producto 1.0 (`FEAT-13`): tutoriales, menús/campaña, diagnóstico de fallos, balance congelado y optimización de rendimiento. `QA-010` audita todos estos flujos en profundidad antes de congelar código para la ronda Release Candidate (`QA-011`) y el empaquetado final (`TECH-023`).

##### Especificación Detallada
Ejecutar QA funcional, de campaña y de rendimiento sobre `US-020`, `US-021`, `TECH-021` y `TECH-022`.

### Matriz de Casos de Prueba (`QA-010`)
| ID | Área | Escenario / Entrada | Herramienta | Umbral / Resultado Esperado |
| :--- | :--- | :--- | :--- | :--- |
| **TC-01** | 3 Misiones Tutorial | Jugar Misión 1, Misión 2 y Misión 3 completas desde campaña nueva `1:5` | Godot 4.7.2 | 3/3 completadas, márgenes Misión 3 en `5–10 %`, desbloqueos y victoria OK |
| **TC-02** | 5 Fallos Inducidos | Provocar Max-Q, Summerfield, TPS (`LI-900` lunar), sin combustible e impacto + *Revertir 1 clic* | Godot 4.7.2 | 5/5 muestran causa exacta + métricas + *Revertir Plataforma/VAB* con reembolso OK |
| **TC-03** | Preset 1:1 y Aislamiento | Crear campaña `1:1 Realista`, despegar, alternar con campaña `1:5` y reiniciar | Godot 4.7.2 | Constantes reales sin compresión 1:5, `0` mezcla de saves/reglas |
| **TC-04** | Balance Congelado | Ejecutar `FrozenBalanceV1Tests` y toda la suite `SimCore.Tests` | `dotnet test` | 100 % verde `< 1 s`, anti-SSTO y anti-APCP vigentes |
| **TC-05** | Rendimiento y GC | Sesión continua de 10 min en vuelo + 5 ciclos `VAB↔Vuelo↔Menú` | VS 2026 Diagnostic Tools + RenderDoc | **`0` pausas GC Gen2**, `>= 60 FPS` (`p99 < 20 ms`), VRAM `<= 4,8 GB`, RAM `<= 5,0 GB` |

### Plantilla de Evidencia QA (`docs/qa/QA-010_report.md`)
- Commit hash, tabla `TC-01`..`TC-05`, capturas de los 5 diagnósticos de fallo, evidencia profiler GC/FPS/VRAM/RAM y cierre con `0` bugs `P0`/`P1`.

##### Plan de Implementación
1. Correr `dotnet test` (`TC-04`) verificando `FrozenBalanceV1Tests` y toda la suite en verde `< 1 s`.
2. Completar las 3 misiones tutorial desde campaña `1:5` limpia (`TC-01`) y probar el preset `1:1 Realista` + aislamiento de campañas (`TC-03`).
3. Inducir deliberadamente los 5 tipos de fallo y verificar pantalla diagnóstica + *Revertir a Plataforma* / *Revertir al VAB* (`TC-02`).
4. Ejecutar sesión de perfilado de 10 min en VS 2026 Diagnostic Tools + RenderDoc (`TC-05`) y publicar `docs/qa/QA-010_report.md`.

##### Alcance
- **Qué entra (In Scope):**
  - Validación completa de `US-020`, `US-021`, `TECH-021` y `TECH-022` (`TC-01`..`TC-05`).
  - Auditoría independiente de `0` pausas GC Gen2 y cumplimiento del presupuesto de hardware.
- **Qué queda fuera (Out of Scope):**
  - Soak test de 60 min y regresión total RC (`QA-011`).
  - Playtesting con usuarios externos (`QA-012`).

##### Entregables
- `docs/qa/QA-010_report.md` con matriz `TC-01`..`TC-05` y evidencias de profiler

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Probar el tutorial con un save antiguo que ya tiene tecnologías desbloqueadas ocultando bloqueos reales del flujo inicial. | Exigir creación de campaña limpia desde cero en `TC-01` borrando configuraciones temporales. |
| No comprobar la alternancia `1:5 → Menú → 1:1 → Menú → 1:5` dentro de la misma ejecución, ocultando variables estáticas no reiniciadas. | Incluir el cambio consecutivo de presets en una misma sesión sin reiniciar el proceso dentro de `TC-03`. |

##### Criterios de Aceptación
- [ ] Las 3 misiones tutorial se completan de inicio a fin desde campaña limpia `1:5`, y los 5 fallos inducidos muestran diagnóstico físico exacto más *Revertir 1 clic* funcional.
- [ ] Preset `1:1 Realista` inicia, despega y mantiene aislamiento total respecto a campañas `1:5`.
- [ ] Evidencia independiente de VS 2026 Diagnostic Tools y RenderDoc confirma `0` pausas GC Gen2, `>= 60 FPS` (`p99 < 20 ms`), VRAM `<= 4,8 GB` y RAM `<= 5,0 GB`.
- [ ] `docs/qa/QA-010_report.md` publicado con `0` defectos `P0`/`P1` abiertos.

##### Verificación QA
Auto-verificado mediante evidencias trazables en `docs/qa/QA-010_report.md`.

##### Referencias
- `docs/backlog/DOR_Y_DOD.md (Sección 5: Niveles 3 y 4 de QA)`

---

<a id="qa-011"></a>
#### [QA-011] QA Release Candidate: regresión integral (1:5 y 1:1), soak test de 60 min y verificación de build limpia

| Campo | Valor |
| :--- | :--- |
| **ID** | `QA-011` |
| **Tipo** | QA Task |
| **Épica** | EP-04 — Ingeniería Modular (VAB), Materiales Core, Economía y Lanzamiento Producto 1.0 |
| **Feature** | FEAT-14 — Release Engineering Windows x64, QA Release Candidate, Playtest y v1.0.0 |
| **Milestone / Sprint** | `M2` / Sprint 10 |
| **Prioridad / Estado** | `P0` / `Backlog` |
| **Estimación / SP** | `36 h` / `8 SP` |
| **Dependencias** | `QA-010` |
| **Labels** | `P0-critico`, `tipo:qa`, `fase-2`, `area:qa` |

##### Contexto de Negocio y Técnico
Antes de empaquetar la build Release (`TECH-023`) y entregarla a playtesters externos (`QA-012`), el Producto 1.0 debe superar una ronda formal de **QA Release Candidate (RC)** cubriendo regresión total de todos los milestones `M0`..`M2` (modos `1:5` y `1:1`) y un ***soak test* continuo de 60 minutos** diseñado específicamente para atrapar fugas lentas de RAM/VRAM, acumulación de handles o degradación de estabilidad en sesiones largas (`FEAT-14`).

##### Especificación Detallada
Ejecutar la campaña completa de QA Release Candidate sobre el código congelado pre-release.

### Matriz de Casos de Prueba RC (`QA-011`)
| ID | Área | Escenario / Entrada | Herramienta | Umbral / Resultado Esperado |
| :--- | :--- | :--- | :--- | :--- |
| **TC-01** | Suite Unitaria Total | Ejecutar 100 % de `SimCore.Tests` + `pytest tools/lola_pipeline/` en Release | CLI `.NET 8` + Python | 100 % verde (`0` skipped), `< 1,0 s` en `dotnet test` |
| **TC-02** | Regresión Integral 1:5 | Checklist completo: VAB (`Undo/Redo`, simetría, cofias), Misiones 1–3, Polo Sur LOLA, *Ground Clamps*, `F5`/`F9`, audio, VFX | Godot 4.7.2 | 100 % Pass, `0` errores en consola |
| **TC-03** | Regresión Integral 1:1 | Campaña `1:1 Realista`: atmósfera sin compresión, ascenso orbital, MapView, guardado/carga | Godot 4.7.2 | 100 % Pass, física 1:1 consistente |
| **TC-04** | Soak Test 60 Min | Sesión ininterrumpida de **60 minutos**: >= 6 lanzamientos, *Revertir*, `F5`/`F9`, *Time Warp* `100.000×`, cambios VAB↔Vuelo y alunizaje polar | VS 2026 / PerfMon + Log GPU | **Pendiente plana de RAM (`<= 5,0 GB`) y VRAM (`<= 4,8 GB`)**, `0` crashes, `0` errores consola, `>= 60 FPS` al minuto 60 |
| **TC-05** | Consola y Warnings | Revisión exhaustiva del log completo de 60 min | Log Godot | `0` excepciones C#, `0` warnings Jolt, `0` fugas de `Node`/RID al salir |

### Plantilla de Evidencia QA (`docs/qa/QA-011_rc_report.md`)
- Commit hash RC, tabla `TC-01`..`TC-05`, serie temporal/gráfica de RAM y VRAM cada 5 min durante los 60 min del *soak test*, conteo de objetos huérfanos al cerrar y lista de bugs (`0` `P0`/`P1`).

##### Plan de Implementación
1. Ejecutar `dotnet test -c Release` y `pytest tools/lola_pipeline/` (`TC-01`) verificando 100 % en verde sin pruebas omitidas.
2. Ejecutar el checklist de regresión funcional completo en modo `1:5` (`TC-02`) y en modo `1:1` (`TC-03`).
3. Ejecutar el *soak test* ininterrumpido de 60 minutos registrando muestras de RAM, VRAM y FPS cada 5 minutos (`TC-04`) e inspeccionar el log completo al cerrar la aplicación (`TC-05`).
4. Triagear y re-verificar correcciones de cualquier `P0`/`P1` hallado y publicar el acta `docs/qa/QA-011_rc_report.md`.

##### Alcance
- **Qué entra (In Scope):**
  - Regresión integral de Capítulo 1 (`M0`..`M2`) en modos `1:5` y `1:1`.
  - *Soak test* continuo de 60 minutos con muestreo de RAM, VRAM y FPS.
  - Auditoría completa de logs y fugas de nodos/RIDs al salir.
- **Qué queda fuera (Out of Scope):**
  - Generación del paquete exportado Windows x64 (`TECH-023`).
  - Sesiones con usuarios externos (`QA-012`).

##### Entregables
- `docs/qa/QA-011_rc_report.md` con tabla `TC-01`..`TC-05` y serie temporal RAM/VRAM de 60 min

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Fuga lenta de `20 MB` por transición VAB→Vuelo que pasa inadvertida en pruebas de 5 min pero crashea tras 45 min en 16 GB RAM. | El *soak test* de 60 min con `>= 6` ciclos completos de transición y muestreo cada 5 min detecta cualquier tendencia creciente de RAM/VRAM antes de empaquetar. |
| Correr el *soak test* de 60 minutos en estado pasivo (órbita estática sin interacción), sin ejercitar transiciones de escenas ni `ThreadPool`. | Exigir actividad continua en `TC-04`: al menos 6 lanzamientos, *Revertir*, `F5`/`F9`, cambios VAB↔Vuelo, *Time Warp* `100.000×` y alunizaje polar durante los 60 min. |

##### Criterios de Aceptación
- [ ] 100 % de `SimCore.Tests` (`-c Release`) y pruebas del pipeline LOLA pasan en verde sin tests deshabilitados.
- [ ] El checklist de regresión integral de Capítulo 1 aprueba al 100 % tanto en `1:5 Calibrada` como en `1:1 Realista`.
- [ ] El *soak test* continuo de 60 minutos finaliza con `0` crashes, `0` excepciones C#, `0` fugas sostenidas de RAM (`<= 5,0 GB`) ni VRAM (`<= 4,8 GB`) y `>= 60 FPS` al minuto 60.
- [ ] `docs/qa/QA-011_rc_report.md` firmado con `0` defectos `P0`/`P1` abiertos, habilitando `TECH-023`.

##### Verificación QA
Auto-verificado mediante evidencias del *soak test* de 60 min y regresión en `docs/qa/QA-011_rc_report.md`.

##### Referencias
- `docs/backlog/DOR_Y_DOD.md (Sección 5: Nivel 4 QA — Soak Testing 60 min)`

---

<a id="tech-023"></a>
#### [TECH-023] Exportación y empaquetado automatizado Windows x64 (Godot 4.7.2 .NET Release)

| Campo | Valor |
| :--- | :--- |
| **ID** | `TECH-023` |
| **Tipo** | Technical Issue |
| **Épica** | EP-04 — Ingeniería Modular (VAB), Materiales Core, Economía y Lanzamiento Producto 1.0 |
| **Feature** | FEAT-14 — Release Engineering Windows x64, QA Release Candidate, Playtest y v1.0.0 |
| **Milestone / Sprint** | `M2` / Sprint 10 |
| **Prioridad / Estado** | `P1` / `Backlog` |
| **Estimación / SP** | `20 h` / `5 SP` |
| **Dependencias** | `QA-011` |
| **Labels** | `P1-alto`, `tipo:tech-issue`, `fase-2`, `area:devops-setup`, `area:godot` |

##### Contexto de Negocio y Técnico
Una build que solo funciona desde el editor de Godot o depende de rutas locales (`C:\Users\...` o archivos crudos del repo) no puede entregarse a playtesters ni publicarse como Producto 1.0. `TECH-023` construye el pipeline automatizado y reproducible de **exportación y empaquetado Release Windows x64** (`Godot 4.7.2 .NET`) bajo PowerShell 5.1 (`FEAT-14`).

##### Especificación Detallada
Configurar el preset de exportación Windows Desktop x64 de Godot 4.7.2 `.NET` (`Release`) y crear el script automatizado `scripts/release/build_windows_x64.ps1` (compatible con Windows PowerShell 5.1).

### 1. Configuración de Exportación (`src/GodotGame/export_presets.cfg.template` / preset reproducible)
- Plantillas oficiales de exportación de `Godot 4.7.2 (.NET)` Windows x64 (`dotnet_publish` en `Release`).
- Inclusión estricta de todos los archivos de datos necesarios (`Data/**/*.json`, tiles LOLA procesados, Horizon-Map KTX2, `.glb`, audio `.ogg`).
- **Exclusión obligatoria de archivos de desarrollo:** `0` archivos `.blend`, `0` raw DEMs (`tools/raw_data/`), `0` `tools/.venv/`, `0` `docs/`, `0` `downloads/`, `0` escenas de spike/test descartables.

### 2. Script Reproducible (`scripts/release/build_windows_x64.ps1`)
- Pasos automatizados: (1) ejecuta `dotnet test -c Release` (aborta si falla cualquier test), (2) invoca `Godot_v4.7.2-stable_mono_win64.exe --headless --path src\GodotGame --export-release "Windows Desktop"`, (3) valida que el directorio de salida `dist/ExploradorEspacial-v1.0.0-win-x64/` contiene el `.exe`, `.pck`, ensamblados `.NET` y `README_JUGADOR.txt` (controles + requisitos mínimos), (4) audita ausencia de `.blend`/raw DEMs, y (5) genera archivo `.zip` + checksum `SHA256SUMS.txt`.

### 3. Prueba en Carpeta Limpia
- Copiar el `.zip` a una ruta limpia fuera del repositorio (ej. `C:\Temp\EE_CleanTest\`), descomprimir, lanzar sin editor y verificar que el juego arranca, crea campaña, guarda en `user://` y vuela sin rutas rotas.

##### Plan de Implementación
1. Instalar las plantillas de exportación oficiales de `Godot 4.7.2 (.NET)` y configurar el preset `Windows Desktop` x64 (incluyendo filtros exactos de `*.json` y exclusión de escenas de prueba/fuentes).
2. Escribir `scripts/release/build_windows_x64.ps1` (PowerShell 5.1, AST `0` errores) automatizando: `dotnet test -c Release` → export headless Godot → auditoría de contenido → empaquetado `.zip` + `SHA256SUMS.txt`.
3. Redactar `scripts/release/README_JUGADOR.txt` con requisitos mínimos (Windows 10/11 x64, Vulkan, 16 GB RAM, GPU 6 GB VRAM), atajos de teclado y guía breve de inicio.
4. Ejecutar el script, descomprimir el `.zip` en un directorio limpio externo al repositorio y validar arranque, campaña, VAB, vuelo, guardado `F5`/`F9` y cierre limpio.

##### Alcance
- **Qué entra (In Scope):**
  - Preset de exportación Release Windows x64 para Godot 4.7.2 `.NET`.
  - Script reproducible `scripts/release/build_windows_x64.ps1` + `SHA256SUMS.txt` + `README_JUGADOR.txt`.
  - Verificación de arranque independiente en carpeta limpia fuera del repo.
- **Qué queda fuera (Out of Scope):**
  - Instaladores MSI/InnoSetup firmados con certificado EV comercial o compilaciones Linux/macOS (post-1.0).
  - Integración Steamworks SDK.

##### Entregables
- `scripts/release/build_windows_x64.ps1` y `scripts/release/README_JUGADOR.txt`
- Preset de exportación configurado (`src/GodotGame/export_presets.cfg` o plantilla documentada)
- Artefacto verificado `ExploradorEspacial-v1.0.0-rc1-win-x64.zip` + `SHA256SUMS.txt`

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Godot omite archivos `.json` o `.r16` de `Data/` al empaquetar `.pck` si no se declaran explícitamente en `include_filter`. | Declarar `*.json, *.r16, *.ktx2` en `include_filter` y verificar en la prueba de carpeta limpia la carga de catálogo, presets y parche polar LOLA. |
| Dependencia implícita del SDK `.NET 8` instalado en el equipo de desarrollo que haga fallar el ejecutable en otra PC Windows x64. | Configurar exportación *self-contained* o verificar el empaquetado completo del runtime embebido de Godot 4.7.2 `.NET` y probar el `.zip` en carpeta limpia. |

##### Criterios de Aceptación
- [ ] El comando `powershell -ExecutionPolicy Bypass -File .\scripts\release\build_windows_x64.ps1` corre `dotnet test -c Release`, exporta en modo Release y genera el `.zip` + `SHA256SUMS.txt` sin intervención manual.
- [ ] El paquete descomprimido en un directorio limpio fuera del repositorio arranca correctamente en Windows x64, carga el catálogo JSON, el VAB, las 3 misiones y el parche polar LOLA sin rutas hardcodeadas ni dependencias del editor.
- [ ] Auditoría del `.zip` confirma `0` archivos `.blend`, `0` raw DEMs, `0` carpetas `.venv/` ni archivos temporales de desarrollo.
- [ ] El script `build_windows_x64.ps1` pasa validación AST de PowerShell 5.1 con `0` errores de sintaxis.

##### Verificación QA
Prueba de descompresión y ejecución completa en carpeta limpia como build entregada a los 5+ testers en `QA-012`.

##### Referencias
- `docs/backlog/DOR_Y_DOD.md (Sección 4.2: DoD de Gate/Release — paquete Windows x64 probado en directorio limpio)`
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 4: Producto 1.0)`

---

<a id="qa-012"></a>
#### [QA-012] QA de Playtesting Externo (5+ sesiones), triage de severidad y verificación de parches críticos

| Campo | Valor |
| :--- | :--- |
| **ID** | `QA-012` |
| **Tipo** | QA Task |
| **Épica** | EP-04 — Ingeniería Modular (VAB), Materiales Core, Economía y Lanzamiento Producto 1.0 |
| **Feature** | FEAT-14 — Release Engineering Windows x64, QA Release Candidate, Playtest y v1.0.0 |
| **Milestone / Sprint** | `M2` / Sprint 10 |
| **Prioridad / Estado** | `P0` / `Backlog` |
| **Estimación / SP** | `52 h` / `13 SP` |
| **Dependencias** | `TECH-023` |
| **Labels** | `P0-critico`, `tipo:qa`, `fase-2`, `area:qa`, `area:ui-hud` |

##### Contexto de Negocio y Técnico
El autor de un simulador aeroespacial siempre sufre 'ceguera de creador': sabe exactamente qué tecla pulsar y cómo leer el Navball. La única forma honesta de validar que el Producto 1.0 es publicable antes de `GATE-03` es observar a **5+ jugadores/testers externos** operar la build empaquetada Windows x64 sin ayuda, clasificar cada fricción y bug (`P0`–`P3`), corregir todos los críticos y re-verificar la build RC final (`FEAT-14`).

##### Especificación Detallada
Coordinar, ejecutar y consolidar el programa de **Playtesting Externo (5+ sesiones)** sobre el paquete Windows x64 de `TECH-023`.

### Protocolo y Matriz de Pruebas Observacionales (`QA-012`)
| ID | Dimensión | Qué se observa / mide | Métrica / Umbral de Aceptación |
| :--- | :--- | :--- | :--- |
| **TC-01** | Instalación limpia | Descompresión y primer arranque por parte de cada tester en su PC / perfil limpio | 5/5 arrancan sin errores ni ayuda técnica |
| **TC-02** | Autonomía Misión 1 | Construcción en VAB (TWR, CG/CP), despegue, Max-Q y recuperación | `>= 4/5` testers completan Misión 1 sin intervención del dev |
| **TC-03** | Autonomía Misión 2 | Diseño 2 etapas, giro gravitatorio, inserción LEO y reentrada `LI-900` | `>= 4/5` testers completan Misión 2 sin intervención del dev |
| **TC-04** | Claridad UI/Alertas | Comprensión de `Navball3D`, `MapView`, calculadora VAB y diagnósticos post-fallo | Cero bloqueos de comprensión severos (`P0`/`P1`) sin parchear |
| **TC-05** | Triage y Re-verificación | Clasificación de todos los hallazgos (`P0`–`P3`), corrección de `100 %` `P0`/`P1` y nueva build RC final | `0` bugs `P0`/`P1` abiertos tras re-verificación en build RC final |

### Plantilla de Evidencia (`docs/qa/QA-012_playtest_report.md`)
- Perfil anónimo de los `>= 5` testers (experiencia previa en KSP/Juno vs novatos), tiempos por misión, transcripción de puntos de bloqueo, matriz completa de bugs/fricciones (`P0`–`P3`), commits de parches aplicados y verificación de la build RC final.

##### Plan de Implementación
1. Preparar guion observacional no guiado (`docs/qa/PLAYTEST_PROTOCOL.md`) + cuestionario corto post-sesión y distribuir el paquete Windows x64 de `TECH-023` a `>= 5` testers externos (mezclando perfiles novatos y experimentados).
2. Conducir las `>= 5` sesiones observando en silencio (sin dar pistas salvo bloqueo total registrado) y midiendo tiempos de Misión 1, Misión 2 y exploración de Misión 3.
3. Realizar triage de todos los bugs y fricciones UX en severidades `P0`–`P3`, coordinar la corrección del 100 % de los `P0`/`P1` y regenerar la build RC final con `build_windows_x64.ps1`.
4. Re-verificar cada parche `P0`/`P1` sobre la build RC final (más `dotnet test`) y publicar `docs/qa/QA-012_playtest_report.md`.

##### Alcance
- **Qué entra (In Scope):**
  - Al menos 5 sesiones observacionales externas sobre la build empaquetada Windows x64.
  - Triage completo (`P0`–`P3`), verificación de correcciones críticas y re-empaquetado de build RC final.
  - Informe consolidado `docs/qa/QA-012_playtest_report.md`.
- **Qué queda fuera (Out of Scope):**
  - Implementación de features de Capítulo 2 sugeridas por testers (se anotan en el backlog post-1.0).
  - Campaña de marketing o distribución pública masiva.

##### Entregables
- `docs/qa/PLAYTEST_PROTOCOL.md`
- `docs/qa/QA-012_playtest_report.md` (métricas de 5+ sesiones, matriz de bugs/fricciones y cierre de parches `P0`/`P1`)
- Build RC final re-verificada + `SHA256SUMS.txt`

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Intervenir demasiado rápido dando pistas verbales durante las sesiones, ocultando defectos reales de UX/tutorial. | Establecer regla estricta de silencio observacional en `PLAYTEST_PROTOCOL.md`: si el tester necesita ayuda, el punto se registra automáticamente como fricción `P1` de tutorial/UI. |
| Reclutar únicamente testers expertos en KSP/Juno, sesgando la validación de curva de aprendizaje de las Misiones 1 y 2. | Incluir al menos 2 testers sin experiencia previa en simuladores orbitales dentro del grupo mínimo de 5 sesiones externas. |

##### Criterios de Aceptación
- [ ] Se ejecutan y documentan al menos `5` sesiones independientes de *playtesting* externo usando la build Windows x64 de `TECH-023`.
- [ ] Al menos `4 de cada 5` testers completan Misión 1 (Suborbital/Max-Q) y Misión 2 (Órbita LEO + retorno `LI-900`) de forma autónoma sin intervención del desarrollador.
- [ ] El `100 %` de los defectos `P0`/`P1` y fricciones severas descubiertas durante el playtest han sido corregidos, re-empaquetados y re-verificados en la build RC final.
- [ ] `docs/qa/QA-012_playtest_report.md` publicado con matriz completa de cierre y `0` bugs `P0`/`P1` abiertos.

##### Verificación QA
Auto-verificado mediante informe consolidado `docs/qa/QA-012_playtest_report.md` y re-ejecución de `dotnet test` + build RC final.

##### Referencias
- `docs/backlog/DOR_Y_DOD.md (Sección 5: Nivel 5 QA — Playtesting externo 5+ testers)`
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 1 y Sección 4: Validación con terceros antes de Cap. 2)`

---

<a id="gate-03"></a>
#### [GATE-03] Gate Go/No-Go #3 y Release Producto 1.0 (v1.0.0 — Capítulo 1 Completo)

| Campo | Valor |
| :--- | :--- |
| **ID** | `GATE-03` |
| **Tipo** | Gate |
| **Épica** | EP-04 — Ingeniería Modular (VAB), Materiales Core, Economía y Lanzamiento Producto 1.0 |
| **Feature** | FEAT-14 — Release Engineering Windows x64, QA Release Candidate, Playtest y v1.0.0 |
| **Milestone / Sprint** | `M2` / Sprint 10 |
| **Prioridad / Estado** | `P0` / `Backlog` |
| **Estimación / SP** | `20 h` / `5 SP` |
| **Dependencias** | `QA-012` |
| **Labels** | `P0-critico`, `tipo:gate`, `fase-2`, `area:qa`, `area:devops-setup` |

##### Contexto de Negocio y Técnico
`GATE-03` es el hito culminante de toda la estrategia **'Dos Productos / Capítulo 1 primero'**: certifica el lanzamiento oficial del **Producto 1.0 (`v1.0.0`)** (Campaña completa de Ascenso Directo Tierra–Polo Sur LOLA–Tierra) y ejecuta la **decisión estratégica formal `Go/No-Go #3`** sobre si el proyecto abre el Capítulo 2 (`M3`–`M5`: Docking/EVA, Base Lunar, ECLSS y ISRU, ~4.300 h adicionales) o consolida el 1.0.

##### Especificación Detallada
Ejecutar el protocolo formal de cierre de Release **`v1.0.0`** y decisión estratégica **`Go/No-Go #3`** al concluir `QA-012`.

### Protocolo Formal de Release y Auditoría
1. **Completitud del Capítulo 1 (`M0` + `M1A` + `M1B` + `M2`):** confirmar que los 60 ítems ejecutables previos del Capítulo 1 (incluyendo `QA-001`..`QA-012`, `GATE-01` y `GATE-02`) están en columna `Done` con `0` defectos `P0`/`P1` abiertos.
2. **Publicación del Artefacto `v1.0.0`:**
   - Crear tag anotado `v1.0.0` en `main` (`git tag -a v1.0.0 -m ...`).
   - Generar notas de versión (`CHANGELOG.md` / GitHub Release `v1.0.0`) adjuntando `ExploradorEspacial-v1.0.0-win-x64.zip` y `SHA256SUMS.txt` validados en carpeta limpia.
3. **Retrospectiva de Ingeniería Capítulo 1:**
   - Comparar horas reales acumuladas por Milestone (`M0`, `M1A`, `M1B`, `M2`) frente a las **`1.372 h`** planificadas (incluyendo `214 h` de QA).
   - Documentar lecciones técnicas aprendidas (Godot 4.7.2 .NET, Jolt, LOLA, VAB, rendimiento RTX 3050) y recepción cualitativa/cuantitativa de los playtesters externos.

### Regla de Decisión Estratégica `Go/No-Go #3` (Apertura de Capítulo 2)
- **`GO` (Abrir Capítulo 2):** Release `v1.0.0` publicado y estable, playtesting validado (`>= 4/5` autonomía + interés genuino en expansión) y capacidad/tiempo real confirmados → autoriza descongelar **`EPIC-001`..`EPIC-005`** (`M3`) y refinar Sprint 11 en User Stories/Tech Issues finos bajo DoR.
- **`NO-GO` (Posponer Cap. 2 / Consolidar Producto 1.0):** si existen defectos críticos abiertos, el playtest evidencia falta de retención o no existe capacidad real para afrontar `4.300 h` adicionales → publicar/consolidar `v1.0.x` como producto completo exitoso y activar plan de remediación o pausa estratégica antes de re-evaluar.

##### Plan de Implementación
1. Verificar en GitHub Projects v2 que los 60 ítems previos del Capítulo 1 y todas las QA (`QA-001`..`QA-012`) están en `Done` con `0` bugs `P0`/`P1`.
2. Publicar `CHANGELOG.md` de `v1.0.0`, crear tag Git `v1.0.0` y generar el artefacto final Windows x64 + `SHA256SUMS.txt` verificado en carpeta limpia.
3. Redactar la retrospectiva de horas reales vs `1.372 h` planificadas y métricas de calidad/playtest en `docs/gates/GATE-03_release_1_0_decision.md`.
4. Registrar formalmente la decisión estratégica `Go/No-Go #3` sobre Capítulo 2 y cerrar el Milestone `M2` en GitHub.

##### Alcance
- **Qué entra (In Scope):**
  - Auditoría final de cierre de Capítulo 1 (`M0`–`M2`).
  - Creación de tag `v1.0.0`, `CHANGELOG.md` y publicación del paquete Release Windows x64 verificado.
  - Retrospectiva de esfuerzo/calidad y acta formal `Go/No-Go #3` sobre Capítulo 2.
- **Qué queda fuera (Out of Scope):**
  - Implementación técnica de épicas de Capítulo 2 (`EPIC-001`..`EPIC-013`, que se refinan solo tras un `GO` aprobado aquí).

##### Entregables
- Tag Git `v1.0.0` y `CHANGELOG.md`
- Paquete Release final `ExploradorEspacial-v1.0.0-win-x64.zip` + `SHA256SUMS.txt`
- `docs/gates/GATE-03_release_1_0_decision.md` (retrospectiva + decisión `Go/No-Go #3`)

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Abrir el Capítulo 2 sin haber validado ni cerrado limpiamente `v1.0.0`, repitiendo el fracaso de exceso de alcance de KSP 2. | Mantener `EPIC-001`..`EPIC-013` estrictamente bloqueadas en `Backlog` hasta que `v1.0.0` esté etiquetado, probado en carpeta limpia y el acta `GATE-03` esté firmada. |
| Publicar el tag `v1.0.0` con artefacto desincronizado respecto al último parche de `QA-012` o sin checksum verificable. | Generar el paquete `v1.0.0` desde el commit exacto etiquetado usando `build_windows_x64.ps1`, verificar `SHA256SUMS.txt` y correr una prueba de humo final en carpeta limpia. |

##### Criterios de Aceptación
- [ ] Los 60 ítems previos del Capítulo 1 (incluyendo `QA-001`..`QA-012`) están en `Done` con `0` defectos `P0`/`P1` abiertos.
- [ ] El tag `v1.0.0` existe en `main` junto a `CHANGELOG.md` y el paquete Release Windows x64 + `SHA256SUMS.txt` verificado en directorio limpio.
- [ ] La retrospectiva cuantitativa comparando horas reales vs `1.372 h` planificadas y resultados de playtesting está registrada en `docs/gates/GATE-03_release_1_0_decision.md`.
- [ ] El acta contiene decisión explícita `Go/No-Go #3` habilitando (o posponiendo de forma documentada) el refinamiento del Capítulo 2 (`M3`–`M5`).

##### Verificación QA
Verificación del artefacto final `v1.0.0` en carpeta limpia, revisión de `QA-011`/`QA-012` y firma de `GATE-03_release_1_0_decision.md`.

##### Referencias
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 4: Producto 1.0 y Decisión Estratégica Capítulo 2)`
- `docs/backlog/DOR_Y_DOD.md (Sección 3.2 y 4.2: DoR/DoD para Gate/Release y Epic)`

---

### Milestone `M3` — M3 — Cap. 2 / Fase 3: Docking, EVA, Propulsión Avanzada y Ensayos

<a id="epic-001"></a>
#### [EPIC-001] Épica: Rendezvous orbital, Docking físico en Jolt y diagonalización de tensor de inercia 3x3

| Campo | Valor |
| :--- | :--- |
| **ID** | `EPIC-001` |
| **Tipo** | Epic |
| **Épica** | EP-05 — Operaciones Orbitales Avanzadas: Docking, EVA, Propulsión y Ensayos |
| **Feature** | FEAT-15 — Rendezvous, Docking Físico Asimétrico y EVA (Cap. 2) |
| **Milestone / Sprint** | `M3` / Sprint 11 |
| **Prioridad / Estado** | `P2` / `Backlog` |
| **Estimación / SP** | `260 h` / `21 SP` |
| **Dependencias** | `GATE-03` |
| **Labels** | `P2-medio`, `tipo:epic`, `cap-2-fase-3`, `area:fisica-jolt`, `area:orbital` |

##### Contexto de Negocio y Técnico
Durante todo el Capítulo 1 (Producto 1.0), las misiones lunares son estrictamente de **Ascenso Directo** (`ADR-002`, `INFORME_VIABILIDAD_Y_ROADMAP.md` Sección 2.2 #9). Al aprobarse `GATE-03` y abrirse el Capítulo 2 (`M3` / `FEAT-15`), bajar hábitats y reactores de `15+ t` a la superficie lunar vuelve indispensable la arquitectura **LOR (*Lunar Orbit Rendezvous*)** y el ensamblaje orbital. Además, `RigidBody3D.Inertia` en Godot acepta únicamente la diagonal principal en ejes locales: para estaciones espaciales asimétricas acopladas en LLO, `SimCore` debe diagonalizar el **tensor de inercia completo $3\times 3$**.

##### Especificación Detallada
**[ÉPICA CONGELADA HASTA APROBAR `GATE-03`]** Alcance técnico completo de **Rendezvous Orbital, Docking Físico en Jolt y Diagonalización de Tensor $3\times 3$** para desglose inmediato al iniciar Sprint 11.

### 1. Alcance Técnico y Físico
- **Navegación de Rendezvous:** cálculo de *Closest Approach* (dos marcadores de mínima distancia temporal en `MapView`), modo `Objetivo` completo en `Navball3D` (vector velocidad relativa $\Delta\mathbf{v}_{\text{rel}}$ y dirección al puerto objetivo) y modo traslación RCS **6DOF** (`IJKL/HN`).
- **Docking Físico en Jolt (`ADR-002`):** aproximación magnética suave (`< 1,5 m`, velocidad relativa `< 0,5 m/s`, desalineación `< 5°`) entre dos puertos compatibles → fusión atómica de ambos `VabPartGraph` en un **único `RigidBody3D` compuesto** conservando momento lineal y angular totales, y soporte de *Undocking* limpio restaurando ambos grafos.
- **Diagonalización del Tensor de Inercia $3\times 3$ (`SimCore`):** extender `RocketMassSteiner` con cálculo de autovalores y autovectores (Jacobi simétrico $3\times 3$) para rotar la base principal de inercia de estaciones asimétricas sin acoplamientos giroscópicos falsos.

### 2. Desglose Tentativo de Futuros Issues al Descongelarse (Sprint 11)
- `TECH-101`: Diagonalización Jacobi $3\times 3$ en `SimCore` + tests `xUnit` de estaciones en L / T asimétricas.
- `TECH-102`: Fusión/división atómica de `VabPartGraph` y transferencia de recursos/momento en `VesselPhysicsController`.
- `US-101`: Planificar *rendezvous* en `MapView` con marcadores de *closest approach* y modo `Objetivo` en `Navball3D`.
- `US-102`: Ejecutar maniobras RCS 6DOF y acoplar/desacoplar dos naves en LLO mediante puertos de docking.
- `US-103`: Transferir propelente y tripulación entre vehículos acoplados en órbita.

##### Plan de Implementación
1. Esperar aprobación formal de `GATE-03` (`GO CAPÍTULO 2`) antes de escribir código de producción.
2. Refinar esta épica en los 5 issues ejecutables (`TECH-101..102`, `US-101..103`, cada uno `<= 13 SP`) cumpliendo el 100 % de la DoR.
3. Implementar diagonalización Jacobi $3\times 3$ en `SimCore` y validar conservación de momento angular en cuerpos asimétricos vía `xUnit`.
4. Implementar puertos de acoplamiento, fusión/división atómica de `VabPartGraph` en Jolt y UI de *closest approach* + traslación RCS 6DOF.
5. Validar 10 ciclos consecutivos de *docking/undocking* + `F5`/`F9` en LLO dentro de `QA-013`.

##### Alcance
- **Qué entra (In Scope):**
  - UI de *closest approach* en `MapView` y modo `Objetivo` (velocidad relativa) en `Navball3D`.
  - Control de traslación RCS 6DOF y puertos de acoplamiento físico en Jolt.
  - Fusión/división atómica de `VabPartGraph` y diagonalización del tensor de inercia $3\times 3$.
- **Qué queda fuera (Out of Scope):**
  - Desarrollo antes de cerrar `GATE-03` (prohibido por estrategia Dos Productos).
  - Brazos robóticos articulados (Canadarm) — diferidos más allá de `M3`.

##### Entregables
- Refinamiento en User Stories / Tech Issues aprobados bajo DoR en Sprint 11
- Módulo `InertiaTensorDiagonalizer.cs` en `SimCore` + `DockingPortController.cs` en `GodotGame`
- Pieza `docking_port` (`.glb` + JSON) y UI de *rendezvous*

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Explosión física (*Kraken*) al fusionar dos `RigidBody3D` que todavía mantienen contacto/penetración en el frame del acople. | Congelar ambos cuerpos al cierre de `_PhysicsProcess`, desactivar colisiones mutuas, calcular la pose exacta de puerto-a-puerto y el momento total conservado en 64-bit, e instanciar el cuerpo unificado atómicamente. |
| Desincronización de *Krakensbane* cuando la nave objetivo entra en la burbuja física de `2 km`. | Reutilizar la histéresis de `PhysicsBubbleManager` (`TECH-011`) sincronizando ambas naves al mismo marco de velocidad flotante al cruzar `< 1,8 km`. |

##### Criterios de Aceptación
- [ ] Permanece congelada en `Backlog` hasta aprobarse formalmente `GATE-03` y luego se descompone en User Stories / Technical Issues `<= 13 SP` cumpliendo DoR.
- [ ] Dos naves logran *rendezvous* asistido por *closest approach* y acoplamiento físico en LLO fusionando y separando sus `VabPartGraph` sin *Kraken* ni pérdida de momento.
- [ ] Estaciones asimétricas acopladas rotan de forma físicamente exacta mediante diagonalización del tensor de inercia $3\times 3$ verificada en `SimCore.Tests`.
- [ ] Supera los criterios de *docking* y persistencia en `QA-013`.

##### Verificación QA
Desglose auditado bajo DoR al abrir Sprint 11 y verificación de 10 ciclos *docking/undocking* + tensor $3\times 3$ en `QA-013`.

##### Referencias
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 2.2 #4: Tensor 3x3 y Sección 2.2 #9: Docking como hito de Fase 3)`
- `docs/backlog/DOR_Y_DOD.md (Sección 3.2 y 4.2: DoR/DoD para Epic)`

---

<a id="epic-002"></a>
#### [EPIC-002] Épica: Sistema de EVA (astronautas con jetpack RCS 6DOF, escaleras y caminatas lunares)

| Campo | Valor |
| :--- | :--- |
| **ID** | `EPIC-002` |
| **Tipo** | Epic |
| **Épica** | EP-05 — Operaciones Orbitales Avanzadas: Docking, EVA, Propulsión y Ensayos |
| **Feature** | FEAT-15 — Rendezvous, Docking Físico Asimétrico y EVA (Cap. 2) |
| **Milestone / Sprint** | `M3` / Sprint 11 |
| **Prioridad / Estado** | `P2` / `Backlog` |
| **Estimación / SP** | `200 h` / `21 SP` |
| **Dependencias** | `EPIC-001` |
| **Labels** | `P2-medio`, `tipo:epic`, `cap-2-fase-3`, `area:godot`, `area:fisica-jolt` |

##### Contexto de Negocio y Técnico
Las actividades extravehiculares (**EVA**) conectan el vuelo orbital con la exploración humana de la superficie lunar: permiten inspeccionar naves en órbita, descender escaleras hacia el regolito polar, recoger muestras científicas y posteriormente desplegar infraestructura de base en `M4`. `EPIC-002` completa `FEAT-15` en `M3` tras aprobarse `GATE-03` y `EPIC-001`.

##### Especificación Detallada
**[ÉPICA CONGELADA HASTA APROBAR `GATE-03`]** Alcance técnico completo del **Sistema de EVA** (órbita 6DOF y superficie lunar `1,625 m/s²`).

### 1. Alcance Técnico y Físico
- **Controlador esférico de astronauta (`EvaAstronautController.cs`):** vector `up` dinámico alineado radialmente al centro del cuerpo planetario (sin suponer `+Y` global), locomoción calibrada para gravedad lunar (`1,625 m/s²`, pasos largos/saltos suaves y escaleras de acceso a esclusas).
- **Jetpack RCS 6DOF:** propulsión autónoma en microgravedad (inspirada en MMU/SAFER) integrada dentro de `KrakensbaneManager` con cambio de foco atómico `Nave ↔ Astronauta` (`[` / `]`) sin perder la órbita de ninguno de los dos.
- **Autonomía del traje (PLSS):** reservas finitas de `O₂`, batería y propelente RCS del traje recargables al reingresar a la cabina presurizada; alertas progresivas antes de agotamiento.

### 2. Desglose Tentativo de Futuros Issues al Descongelarse (Sprint 11)
- `TECH-103`: Controlador físico esférico de personaje + cambio de foco atómico en `KrakensbaneManager` y `PersistenceService`.
- `US-104`: Salir por esclusa en órbita, maniobrar con jetpack RCS 6DOF y regresar a la cápsula.
- `US-105`: Descender por escalera sobre el Polo Sur LOLA, caminar en `1,625 m/s²`, recolectar muestras y gestionar reservas del traje.

##### Plan de Implementación
1. Descongelar solo tras `GATE-03` y refinar en 3–4 issues `<= 13 SP` cumpliendo DoR.
2. Modelar astronauta `.glb` con animaciones básicas (caminata lunar, flotación 6DOF, escalera) en escala `(1,1,1)`.
3. Implementar controlador esférico con vector radial `up`, jetpack 6DOF, consumo PLSS y cambio de foco *Krakensbane* `Nave ↔ Astronauta`.
4. Validar EVA orbital y en superficie polar LOLA (incluyendo `F5`/`F9` con astronauta fuera) en `QA-013`.

##### Alcance
- **Qué entra (In Scope):**
  - Transición cabina ↔ exterior por esclusa y escaleras.
  - Jetpack RCS 6DOF en órbita y locomoción esférica lunar (`1,625 m/s²`).
  - Cambio de foco *Krakensbane* `Nave ↔ Astronauta` y recursos del traje (O₂/batería/RCS).
- **Qué queda fuera (Out of Scope):**
  - Construcción de bases/cables en EVA (se agrega en `M4` `EPIC-006`/`EPIC-007`).
  - Simulación médica detallada de descompresión de esclusa en esta fase.

##### Entregables
- Issues refinados de Sprint 11 bajo DoR
- `EvaAstronautController.cs`, `EvaPlssModel.cs` (`SimCore`) y asset `astronaut_eva.glb` (Git LFS)

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Al alejarse el astronauta en órbita y cambiar foco, la cápsula desaparece o sufre salto de velocidad al rebasar `Krakensbane`. | Registrar al astronauta como una entidad de primera clase dentro de `PhysicsBubbleManager` y `KrakensbaneManager` con el mismo protocolo atómico de `TECH-011`. |
| Desajuste de escala de colisionador del astronauta al caminar sobre `ConcavePolygonShape3D` de `32×32` quads en pendientes de Shackleton. | Usar `CapsuleShape3D` en escala `(1,1,1)` con detección de pendiente máxima y *step-height* calibrados a la resolución del parche LOLA 1:5. |

##### Criterios de Aceptación
- [ ] Descompuesta en User Stories y Technical Issues `<= 13 SP` solo tras aprobar `GATE-03`.
- [ ] Astronautas salen y reingresan por esclusas tanto en órbita (jetpack RCS 6DOF) como en superficie lunar LOLA (`1,625 m/s²`) sin atravesar colisionadores `ConcavePolygonShape3D`.
- [ ] Cambiar foco de `KrakensbaneManager` entre nave y astronauta conserva trayectorias exactas y soporta `F5`/`F9`.
- [ ] El consumo de `O₂`, batería y RCS del traje está conectado con la cabina y validado en `QA-013`.

##### Verificación QA
Pruebas de EVA orbital, caminata polar LOLA, cambio de foco y agotamiento de traje durante `QA-013`.

##### Referencias
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 4: Fase 3 Cap. 2 — EVA)`
- `docs/backlog/DOR_Y_DOD.md (Sección 3.2 y 4.2: DoR/DoD para Epic)`

---

<a id="epic-003"></a>
#### [EPIC-003] Épica: Expansión a 5 propelentes (+Hipergólicos, +Methalox con criorefrigerador 90 K) y 5 ciclos de motor

| Campo | Valor |
| :--- | :--- |
| **ID** | `EPIC-003` |
| **Tipo** | Epic |
| **Épica** | EP-05 — Operaciones Orbitales Avanzadas: Docking, EVA, Propulsión y Ensayos |
| **Feature** | FEAT-16 — Propulsión/Metalurgia Avanzada y Banco de Ensayos Físicos (Cap. 2) |
| **Milestone / Sprint** | `M3` / Sprint 12 |
| **Prioridad / Estado** | `P2` / `Backlog` |
| **Estimación / SP** | `240 h` / `21 SP` |
| **Dependencias** | `GATE-03` |
| **Labels** | `P2-medio`, `tipo:epic`, `cap-2-fase-3`, `area:materiales`, `area:simcore` |

##### Contexto de Negocio y Técnico
El Capítulo 1 acotó intencionalmente la propulsión a 3 familias (`APCP`, `Kerolox`, `Hydrolox`). Para sostener misiones lunares de larga estancia, estaciones orbitales, módulos de aterrizaje con múltiples reinicios y lanzadores pesados reutilizables, la Fase 3 (`M3` / `FEAT-16`) expande `SimCore` y el VAB a las **5 familias de propelentes** y los **5 ciclos completos de motor** documentados en `Simulador Espacial Realista en Godot.md`.

##### Especificación Detallada
**[ÉPICA CONGELADA HASTA APROBAR `GATE-03`]** Alcance técnico completo de la expansión a **5 propelentes y 5 ciclos de motor**.

### 1. Dos Nuevas Familias de Propelentes (+ 3 Core de Cap. 1 = 5 Totales)
- **Hipergólicos (`NTO/MON-3` + `MMH/UDMH`):** O/F `1,7–2,6`, `Isp ~260–275 SL / 300–315 Vac` (`RCS ~230 s`), densidad `0,78–0,87 g/cm³`, **cero *boil-off* durante meses**, ignición espontánea y reinicios ilimitados seguros (ideal para módulos lunares y servicio orbital), penalizados por toxicidad y menor $I_{sp}$.
- **Methalox (`LOX/LCH₄`):** O/F `2,3–3,6`, `Isp ~330 SL / 355–380 Vac`, densidad `~0,79 g/cm³` (mucho más compacto que `LH₂`), combustión limpia reutilizable, `~0,15–0,3 %/día` con MLI y **criorefrigerador compartido a `90 K`** (`LOX 90 K` + `LCH₄ 112 K`) que consume potencia eléctrica real para lograr almacenamiento cero-*boil-off*.

### 2. Los 5 Ciclos de Alimentación de Motor
1. **Pressure-Fed (`~30 bar`):** sin turbobombas, altísima fiabilidad/bajo coste, paredes de tanque muy gruesas.
2. **Electric Pump-Fed (Media):** elimina turbinas calientes, añade masa muerta de baterías.
3. **Generador de Gas — GG (`70–120 bar`):** robusto, pierde `1,5–4 s` de $I_{sp}$ por cada `100 atm` al ventear turbina.
4. **Ciclo Expansor Cerrado (`< 70 bar`):** máximo $I_{sp}$ y fiabilidad con `LH₂`/`LCH₄` (RL-10/Vinci), empuje acotado por calor regenerativo.
5. **Combustión Escalonada / FFSC (`200–300 bar`):** máximo empuje y rendimiento (RS-25/RD-180/Raptor), exige superaleaciones resistentes a gas rico en oxígeno (`EPIC-004`).

### 3. Desglose Tentativo de Futuros Issues (Sprint 12)
- `TECH-104`: Extender `PropellantCatalog` y `EngineCycleModel` en `SimCore` (5 propelentes + 5 ciclos + criorefrigerador 90 K).
- `US-106`: Configurar motores por ciclo y usar Hipergólicos / Methalox en VAB y vuelo con plumas específicas.
- `US-107`: Operar criorefrigeradores eléctricos a `90 K` en órbita/tránsito integrados con baterías y paneles solares.

##### Plan de Implementación
1. Descongelar solo tras `GATE-03` y refinar en 3–4 issues `<= 13 SP` cumpliendo DoR.
2. Ampliar `propellants_cap2.json`, `EngineCycleModel.cs` y `CryoCoolerModel.cs` en `SimCore` con pruebas unitarias `xUnit`.
3. Actualizar calculadora del VAB, catálogo de motores, plumas de escape (Methalox azul-violeta / Hipergólico tenue) y alertas de potencia del criorefrigerador.
4. Auditar paridad con la tabla de ingeniería en `QA-013`.

##### Alcance
- **Qué entra (In Scope):**
  - Hipergólicos y Methalox + criorefrigerador eléctrico a `90 K`.
  - Modelado físico de los 5 ciclos de alimentación de motor (presión de cámara, masa de tanque/batería, $I_{sp}$, requisitos metalúrgicos).
  - Paridad completa entre `SimCore`, VAB y VFX.
- **Qué queda fuera (Out of Scope):**
  - Propulsión nuclear térmica (NTR) o eléctrica iónica (fuera del alcance definido).
  - Licuefacción lunar ISRU de Methalox/Hydrolox (corresponde a `EPIC-013`).

##### Entregables
- Issues refinados de Sprint 12 bajo DoR
- `EngineCycleModel.cs`, `CryoCoolerModel.cs`, `propellants_cap2.json` y tests `xUnit`

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Romper el balance congelado de las misiones del Capítulo 1 al introducir Methalox/FFSC. | Ubicar Hipergólicos/Methalox/FFSC en tiers de progresión post-alunizaje (`M3` / banco de ensayos `EPIC-005`) manteniendo intacto el arco del Capítulo 1. |
| Explosión combinatoria de variantes de motor en la paleta del VAB (5 propelentes × 5 ciclos = 25 motores redundantes). | Mantener un conjunto limpio de chasis de motor configurables por ciclo/propelente válido en el inspector del VAB en lugar de clonar 25 entradas. |

##### Criterios de Aceptación
- [ ] Refinada en issues `<= 13 SP` bajo DoR únicamente tras aprobar `GATE-03`.
- [ ] Los 5 propelentes y 5 ciclos reproducen fielmente presiones de cámara, masas de tanque/batería, curvas de $I_{sp}$ y *boil-off* del documento base.
- [ ] El criorefrigerador de Methalox/LOX a `90 K` consume potencia eléctrica real y reduce el *boil-off* a cero mientras hay energía.
- [ ] Paridad 100 % verificada entre `SimCore`, calculadora del VAB y `QA-013`.

##### Verificación QA
Verificación de los 5 propelentes, 5 ciclos y consumo eléctrico de criorefrigerador en `QA-013`.

##### Referencias
- `Simulador Espacial Realista en Godot.md (Sección 'Propelentes químicos, evaporación criogénica y ciclos de motor')`
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 4: Fase 3 Cap. 2)`

---

<a id="epic-004"></a>
#### [EPIC-004] Épica: Materiales avanzados (trampa del titanio Ti-6Al-4V, CFRP, 316L, refractarios y TPS TUFROC/RCC)

| Campo | Valor |
| :--- | :--- |
| **ID** | `EPIC-004` |
| **Tipo** | Epic |
| **Épica** | EP-05 — Operaciones Orbitales Avanzadas: Docking, EVA, Propulsión y Ensayos |
| **Feature** | FEAT-16 — Propulsión/Metalurgia Avanzada y Banco de Ensayos Físicos (Cap. 2) |
| **Milestone / Sprint** | `M3` / Sprint 12 |
| **Prioridad / Estado** | `P2` / `Backlog` |
| **Estimación / SP** | `180 h` / `13 SP` |
| **Dependencias** | `EPIC-003` |
| **Labels** | `P2-medio`, `tipo:epic`, `cap-2-fase-3`, `area:materiales` |

##### Contexto de Negocio y Técnico
La metalurgia aeroespacial real está llena de compromisos contraintuitivos que convierten el diseño de cohetes en ingeniería auténtica: la **'trampa del titanio'** (`Ti-6Al-4V` forma hidruros frágiles y resulta peligroso en LOX criogénico), la fragilización por hidrógeno de los aceros metaestables `304L`/`301` (exigiendo **`316L`** para LH₂ prolongado), el límite epoxi de `121 °C` en **`CFRP`**, la oxidación sobre `400 °C` del **Niobio `C-103`** en aire y los escudos reutilizables **`TUFROC`/`RCC`**. `EPIC-004` completa el árbol metalúrgico en `M3` (`FEAT-16`).

##### Especificación Detallada
**[ÉPICA CONGELADA HASTA APROBAR `GATE-03`]** Alcance técnico completo de la **Matriz Metalúrgica y Térmica Avanzada**.

### 1. Nuevos Materiales Estructurales, Refractarios y TPS
- **Acero austenítico estable `316L`:** resuelve la fragilización por hidrógeno que afecta a `304L`/`301` en almacenamiento prolongado de `LH₂`.
- **Titanio `Ti-6Al-4V` (`4,43 g/cm³`, `~880 MPa`) — 'Trampa del Titanio':** excelente para herrajes, soportes aislantes de baja conductividad y recipientes COPV de helio, pero **dispara fallo por hidruros/ignición si se usa en tanques directos de `H₂` o `LOX`**.
- **Fibra de Carbono `CFRP` (`IM7/8552`, `1,57 g/cm³`, `979–2.724 MPa`):** ultraligera para cofias, interetapas y carcasas sólidas, pero su matriz epoxi falla sobre **`121 °C`** continuos y sufre microfisuras con `H₂` sin barrera.
- **Materiales refractarios de tobera:** `Grafito` (barato, frágil), `Inconel 718/625` / `Haynes 230` (requeridos para `FFSC` `200–300 bar`), **`Niobio C-103`** (óptimo para campanas radiativas de vacío pero se oxida rápidamente sobre **`400 °C`** si se enciende en atmósfera densa) y `C-C` / `Renio-Iridio`.
- **TPS reutilizables avanzados:** **`RCC`** (`1,60 g/cm³`, `~1.771 °C`, pesadísimo y carísimo) y **`TUFROC`** (`0,40 g/cm³`, `2.400–2.800 K`, `4×` más ligero y `~100×` más barato que RCC, habilitando naves reutilizables).

### 2. Desglose Tentativo de Futuros Issues (Sprint 12)
- `TECH-105`: Matriz de incompatibilidades químicas/térmicas (`MaterialCompatibilityRules.cs`) en `SimCore` + tests `xUnit`.
- `US-108`: Seleccionar `316L`, `Ti-6Al-4V`, `CFRP`, toberas `Inconel`/`C-103` y TPS `TUFROC`/`RCC` con diagnóstico físico en VAB y vuelo.

##### Plan de Implementación
1. Descongelar solo tras `GATE-03` y refinar en 2–3 issues `<= 13 SP` bajo DoR.
2. Implementar `MaterialCompatibilityRules.cs` en `SimCore` modelando fragilización por H₂, trampa del titanio (`Ti-6Al-4V` + LOX/H₂), límite `121 °C` de `CFRP`, oxidación `> 400 °C` de `C-103` y ciclos de reutilización de `TUFROC`/`RCC`.
3. Añadir materiales PBR `KTX2/BC7` diferenciados (fibra de carbono tejida, titanio, niobio incandescente, TUFROC) respetando el techo VRAM.
4. Validar la matriz completa de incompatibilidades y ensayos en `QA-013`.

##### Alcance
- **Qué entra (In Scope):**
  - `316L`, `Ti-6Al-4V` (trampa del titanio), `CFRP`, refractarios (`Inconel`, `Niobio C-103`) y TPS `TUFROC`/`RCC`.
  - Reglas físicas de incompatibilidad química/térmica en `SimCore`, VAB y vuelo.
- **Qué queda fuera (Out of Scope):**
  - Simulación microestructural por elementos finitos (FEA) en tiempo real.
  - Materiales constructivos lunares (`Lunamer` / sinterizado — `EPIC-011`).

##### Entregables
- Issues refinados de Sprint 12 bajo DoR
- `MaterialCompatibilityRules.cs`, `materials_cap2.json`, shaders/PBR KTX2 y tests `xUnit`

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Que el jugador perciba la 'trampa del titanio' o la oxidación de `C-103` como un bug arbitrario en vez de ciencia real. | Acoplar obligatoriamente estas reglas al Banco de Ensayos (`EPIC-005`) y mostrar diagnósticos metalúrgicos precisos explicando el fenómeno físico. |
| Sobrecargar el presupuesto VRAM al sumar nuevos materiales PBR (`CFRP`, `Ti-6Al-4V`, `C-103`, `TUFROC`, `RCC`) sobre los 6 GB de la RTX 3050. | Reutilizar trim-sheets ORM `KTX2/BC7` compartidos manteniendo el total de texturas de piezas por debajo de `450 MB` y la escena `<= 4,8 GB`. |

##### Criterios de Aceptación
- [ ] Refinada en issues `<= 13 SP` bajo DoR solo tras aprobar `GATE-03`.
- [ ] Usar `Ti-6Al-4V` en servicio directo `LOX`/`H₂`, `CFRP` sobre `121 °C` o `Niobio C-103` en atmósfera densa (`> 400 °C`) dispara fallos metalúrgicos documentados y reproducibles.
- [ ] `316L` resuelve la fragilización por hidrógeno y `TUFROC`/`RCC` habilitan reentradas reutilizables con sus compromisos reales de masa y coste.
- [ ] Matriz metalúrgica completa validada al 100 % en `QA-013`.

##### Verificación QA
Pruebas unitarias y funcionales de la matriz de incompatibilidades metalúrgicas/térmicas en `QA-013`.

##### Referencias
- `Simulador Espacial Realista en Godot.md (Secciones 'Materiales estructurales, criogenia y la trampa del titanio' y 'Sistemas TPS')`

---

<a id="epic-005"></a>
#### [EPIC-005] Épica: Banco de ensayos estáticos, criogénicos y suborbitales para calificación física

| Campo | Valor |
| :--- | :--- |
| **ID** | `EPIC-005` |
| **Tipo** | Epic |
| **Épica** | EP-05 — Operaciones Orbitales Avanzadas: Docking, EVA, Propulsión y Ensayos |
| **Feature** | FEAT-16 — Propulsión/Metalurgia Avanzada y Banco de Ensayos Físicos (Cap. 2) |
| **Milestone / Sprint** | `M3` / Sprint 12 |
| **Prioridad / Estado** | `P2` / `Backlog` |
| **Estimación / SP** | `220 h` / `21 SP` |
| **Dependencias** | `EPIC-003`, `EPIC-004` |
| **Labels** | `P2-medio`, `tipo:epic`, `cap-2-fase-3`, `area:materiales`, `area:ui-hud` |

##### Contexto de Negocio y Técnico
En `Simulador Espacial Realista en Godot.md` se propone reemplazar los 'árboles tecnológicos de puntos mágicos' por **ensayos físicos reproducibles**: probar un tanque criogénico en banco (donde una mala aleación se fractura o fuga `H₂`), encender un motor en banco estático (validando `FFSC` o detectando Summerfield antes de perder un cohete entero) y volar cápsulas instrumentadas de telemetría para calificar TPS. `EPIC-005` implementa el Banco de Ensayos en `M3` (`FEAT-16`).

##### Especificación Detallada
**[ÉPICA CONGELADA HASTA APROBAR `GATE-03`]** Alcance técnico del **Banco de Ensayos Físicos para Calificación**.

### 1. Tres Bancos de Calificación Reproducibles
- **Banco Criogénico de Tanques:** somete una combinación `(Aleación × Propelente × Presión)` a llenado criogénico (`90 K` LOX / `20,4 K` LH₂) y ciclos de presión; detecta fractura frágil, fugas de `H₂` en `CFRP` o 'trampa del titanio' (`Ti-6Al-4V`) entregando un reporte de fallo que orienta al jugador.
- **Banco de Encendido Estático de Motores:** prueba ciclos de motor (`GG`, `Expansor`, `FFSC 200–300 bar`) y materiales de tobera (`Inconel`, `C-103`) en cámara atmosférica o cámara de vacío simulada; califica el motor para producción en el VAB.
- **Vuelos Instrumentados Suborbitales de TPS:** cápsulas de telemetría de bajo coste para calificar `TUFROC`, `RCC` o variantes ablativas bajo flujos térmicos reales antes de misiones tripuladas.

### 2. Desglose Tentativo de Futuros Issues (Sprint 12)
- `TECH-106`: Motor de calificación y estado de fiabilidad/ensayos en `SimCore` integrado con `CampaignEconomyService`.
- `US-109`: Escena de Banco Criogénico y Banco Estático en Godot con telemetría en vivo y reportes diagnósticos.
- `US-110`: Calificar TPS mediante cápsulas instrumentadas y desbloquear piezas en el VAB tras superar ensayos.

##### Plan de Implementación
1. Descongelar solo tras `GATE-03` y refinar en 3 issues `<= 13 SP` cumpliendo DoR.
2. Implementar `QualificationService.cs` en `SimCore` conectando resultados físicos de ensayo con desbloqueos de producción y presupuesto.
3. Construir la escena de Banco de Ensayos en Godot 4.7.2 reutilizando `DeLavalSummerfield`, `MaterialCompatibilityRules` y VFX de pluma/fuga criogénica.
4. Validar todo el flujo de calificación (éxitos + fallos diagnósticos) dentro de `QA-013`.

##### Alcance
- **Qué entra (In Scope):**
  - Banco criogénico de tanques, banco de encendido estático de motores y vuelos instrumentados de TPS.
  - Reportes físicos de fallo que guían al jugador hacia materiales/ciclos correctos.
  - Integración con el presupuesto económico de campaña.
- **Qué queda fuera (Out of Scope):**
  - Minijuegos arcade de habilidad manual desconectados de la física de `SimCore`.

##### Entregables
- Issues refinados de Sprint 12 bajo DoR
- `QualificationService.cs` (`SimCore`), escena `TestStandFacility.tscn` y tests `xUnit`

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Que calificar cada pieza se vuelva repetitivo o burocrático. | Requerir ensayo únicamente una vez por clase de tecnología nueva (aleación/ciclo/TPS), con duración corta (`15–30 s` acelerables) y feedback visual/sonoro dramático. |
| Divergencia entre la física ejecutada en el Banco de Ensayos y la física de vuelo real (calificando algo que luego falla inexplicablemente en órbita). | Ejecutar los ensayos directamente sobre `DeLavalSummerfield`, `MaterialCompatibilityRules` y `SuttonGravesScaled` de `SimCore` sin tablas duplicadas. |

##### Criterios de Aceptación
- [ ] Refinada en issues `<= 13 SP` bajo DoR solo tras aprobar `GATE-03`.
- [ ] Cada nueva aleación, ciclo de motor o TPS de `M3` requiere superar su ensayo físico correspondiente (criogénico, estático o suborbital) para entrar en producción en el VAB.
- [ ] Los ensayos fallidos entregan diagnósticos claros con causa metalúrgica/termodinámica exacta sin penalizar con *soft-locks* económicos.
- [ ] Validado end-to-end dentro de `QA-013`.

##### Verificación QA
Verificación de ensayos criogénicos, estáticos y suborbitales (éxito y fallo inducido) en `QA-013`.

##### Referencias
- `Simulador Espacial Realista en Godot.md (Sección 'Sistemas de Protección Térmica — ensayos físicos reproducibles')`
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 4: Fase 3 Cap. 2)`

---

<a id="qa-013"></a>
#### [QA-013] QA Milestone M3: Pruebas de Docking asimétrico (tensor 3x3), EVA orbital/lunar y matriz metalúrgica

| Campo | Valor |
| :--- | :--- |
| **ID** | `QA-013` |
| **Tipo** | QA Task |
| **Épica** | EP-05 — Operaciones Orbitales Avanzadas: Docking, EVA, Propulsión y Ensayos |
| **Feature** | FEAT-16 — Propulsión/Metalurgia Avanzada y Banco de Ensayos Físicos (Cap. 2) |
| **Milestone / Sprint** | `M3` / Sprint 12 |
| **Prioridad / Estado** | `P1` / `Backlog` |
| **Estimación / SP** | `80 h` / `13 SP` |
| **Dependencias** | `EPIC-002`, `EPIC-005` |
| **Labels** | `P1-alto`, `tipo:qa`, `cap-2-fase-3`, `area:qa` |

##### Contexto de Negocio y Técnico
Al concluir el Milestone **`M3`** (primera expansión del Capítulo 2: Docking asimétrico, EVA, 5 propelentes/5 ciclos, metalurgia avanzada y Banco de Ensayos), `QA-013` asegura que ninguna de las nuevas mecánicas rompa la estabilidad de Jolt Physics, *Krakensbane* ni el Producto 1.0 antes de abrir la Base Lunar (`M4`).

##### Especificación Detallada
Ejecutar el plan formal de QA de cierre del Milestone **`M3`** (`EPIC-001`..`EPIC-005`).

### Matriz de Casos de Prueba (`QA-013`)
| ID | Área | Escenario / Entrada | Herramienta | Umbral / Resultado Esperado |
| :--- | :--- | :--- | :--- | :--- |
| **TC-01** | Docking + Tensor 3×3 | 10 ciclos consecutivos de *docking/undocking* en LLO (estación en L asimétrica) + `F5`/`F9` | Godot 4.7.2 + `SimCore.Tests` | `0` Kraken, `0` corrupción de `VabPartGraph`, rotación asimétrica exacta |
| **TC-02** | EVA Orbital y Lunar | Salida por esclusa en LLO (6DOF RCS) y en Shackleton (`1,625 m/s²`), cambio foco, agotamiento traje, `F5`/`F9` | Godot 4.7.2 | `0` saltos *Krakensbane*, colisiones LOLA limpias, reingreso/recarga OK |
| **TC-03** | 5 Propelentes / 5 Ciclos | Pruebas VAB + vuelo de Hipergólicos, Methalox + criorefrigerador `90 K` y los 5 ciclos (`30→300 bar`) | `SimCore.Tests` + VAB/Vuelo | Paridad 100 % tablas base, consumo eléctrico real del criorefrigerador |
| **TC-04** | Matriz Metalúrgica + Banco | Inducir trampa titanio (`Ti-6Al-4V`), límite `CFRP` `121 °C`, oxidación `C-103` `>400 °C`, `316L` y `TUFROC`/`RCC` en Banco de Ensayos | `TestStandFacility.tscn` + `xUnit` | 100 % incompatibilidades detectadas con diagnóstico claro, calificación desbloquea VAB |
| **TC-05** | Regresión 1.0 + Perf | Regresión de campaña Cap. 1 + perfilado GC/VRAM en RTX 3050 | `dotnet test` + RenderDoc + VS 2026 | `0` regresiones Cap. 1, VRAM `<= 4,8 GB`, `0` pausas GC Gen2, `>= 60 FPS` |

### Plantilla de Evidencia (`docs/qa/QA-013_m3_report.md`)
- Commit hash, tabla `TC-01`..`TC-05`, evidencias de 10 ciclos de docking, matriz metalúrgica y firma de cierre de `M3` con `0` bugs `P0`/`P1`.

##### Plan de Implementación
1. Descongelar y detallar casos exactos al aprobarse el refinamiento de Sprints 11–12.
2. Ejecutar la suite `dotnet test` extendida (`TC-01` tensor 3×3, `TC-03`, `TC-04`, `TC-05`).
3. Ejecutar los 10 ciclos de *docking/undocking* en LLO, las pruebas EVA orbitales/polares y el recorrido del Banco de Ensayos en Godot 4.7.2.
4. Medir VRAM/GC/FPS en estación acoplada + EVA, cerrar bugs `P0`/`P1` y publicar `docs/qa/QA-013_m3_report.md`.

##### Alcance
- **Qué entra (In Scope):**
  - Auditoría completa del Milestone `M3` (`TC-01`..`TC-05`).
  - Regresión de estabilidad sobre el Producto 1.0 y presupuesto RTX 3050.
- **Qué queda fuera (Out of Scope):**
  - Simulación de Base Lunar / ECLSS / Radiación (`QA-014`).

##### Entregables
- `docs/qa/QA-013_m3_report.md` con evidencias `TC-01`..`TC-05` y cierre de `M3`

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Aceptar una pequeña inestabilidad en el 8.º ciclo de *docking/undocking* que luego corrompe estaciones permanentes en `M4`. | Exigir 10/10 ciclos limpios con `F5`/`F9` intermedios sin una sola excepción ni deriva de grafo. |
| Fugas de memoria en `VabPartGraph` tras múltiples ciclos de fusión y separación por *docking/undocking*. | Perfilar memoria gestionada `.NET` en Visual Studio 2026 durante los 10 ciclos consecutivos de `TC-01` confirmando `0` referencias retenidas y `0` pausas GC Gen2. |

##### Criterios de Aceptación
- [ ] 10 ciclos consecutivos de *docking/undocking* asimétrico en LLO con `F5`/`F9` intermedios completan con `0` explosiones Jolt ni corrupción de `VabPartGraph`.
- [ ] Pruebas de EVA en órbita y Polo Sur LOLA (incluyendo cambio de foco *Krakensbane*, agotamiento de traje y reingreso) aprueban al 100 %.
- [ ] Matriz de 5 propelentes, 5 ciclos, trampa del titanio, `CFRP`, `C-103`, `TUFROC`/`RCC` y Banco de Ensayos verificada al 100 %.
- [ ] `docs/qa/QA-013_m3_report.md` publicado sin regresiones sobre Cap. 1 y con `0` bugs `P0`/`P1` abiertos.

##### Verificación QA
Auto-verificado mediante acta `docs/qa/QA-013_m3_report.md`, `dotnet test` y perfilado en RTX 3050.

##### Referencias
- `docs/backlog/DOR_Y_DOD.md (Sección 5: Estrategia de QA)`
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 4: Fase 3 Cap. 2)`

---

### Milestone `M4` — M4 — Cap. 2 / Fase 4: Base Lunar, Energía, Radiación y ECLSS

<a id="epic-006"></a>
#### [EPIC-006] Épica: LunarBaseCatchUpSim (SimCore v2.0 con load shedding) y hábitats inflables tipo TransHab

| Campo | Valor |
| :--- | :--- |
| **ID** | `EPIC-006` |
| **Tipo** | Epic |
| **Épica** | EP-06 — Supervivencia Lunar: Base Polar, Energía, Radiación y ECLSS |
| **Feature** | FEAT-17 — Simulador Catch-Up Lunar, Hábitats Inflables y Energía Polar/Nuclear (Cap. 2) |
| **Milestone / Sprint** | `M4` / Sprint 13 |
| **Prioridad / Estado** | `P2` / `Backlog` |
| **Estimación / SP** | `360 h` / `21 SP` |
| **Dependencias** | `QA-013` |
| **Labels** | `P2-medio`, `tipo:epic`, `cap-2-fase-4`, `area:base-lunar-isru`, `area:simcore` |

##### Contexto de Negocio y Técnico
En `ADR-006` eliminamos explícitamente `LunarBaseCatchUpSim` de `SimCore` v1.0 para proteger el alcance del Producto 1.0. Al abrir el Milestone **`M4`** (Base Lunar Inicial / `FEAT-17`), gestionar una base habitada mientras el jugador vuela otra nave o acelera 30 días en *Time Warp* exige un simulador determinista rápido (`< 20 ms` por 30 días lunares) con prioridades de corte de carga (**load shedding**) y despliegue físico de hábitats inflables tipo **TransHab** (> 3× volumen presurizado por masa).

##### Especificación Detallada
**[ÉPICA CONGELADA HASTA APROBAR `GATE-03` y `QA-013`]** Alcance técnico de **`SimCore` v2.0 (`LunarBaseCatchUpSim`)** y **Hábitats Inflables tipo TransHab**.

### 1. `LunarBaseCatchUpSim` (`SimCore` v2.0)
- Integración determinista en segundo plano por sub-pasos fijos de `5–15 min` evaluando energía, térmica, radiación y consumibles vitales sin instanciar nodos 3D cuando el jugador está fuera de la burbuja de `2 km`.
- **Política explícita de *Load Shedding* por prioridad:** ante caída de reservas de batería, desconecta automáticamente en orden estricto: `Nivel 4 (ISRU/Manufactura)` → `Nivel 3 (Criorefrigeración/Comms)` → `Nivel 2 (Iluminación/Auxiliares)` → preservando hasta el último Wh el **`Nivel 1 (ECLSS / Soporte Vital)`**.
- **Interrupción automática de *Time Warp*:** si ocurre un evento crítico (batería `< 15 %`, alerta SPE, fallo ECLSS, agotamiento de O₂/H₂O), frena inmediatamente el warp evitando muertes silenciosas.
- Rendimiento garantizado: avanzar **30 días lunares** (`~2.880–8.640` sub-pasos) en **`< 20 ms`**.

### 2. Hábitats Inflables Tipo TransHab
- Núcleo rígido compacto para caber en cofia + despliegue inflable multicapa (`Nomex`, vejigas herméticas, armadura `Kevlar` para `1 atm`, escudo `Nextel` + espuma contra micrometeoroides, `MLI`) entregando **`> 3×` volumen presurizado** frente a un cilindro rígido de aluminio de masa equivalente.
- Persistencia en `SurfaceState` v2 sobre terreno LOLA y despertar atómico en Jolt al aproximarse `< 2 km` con `0` explosiones.

### 3. Desglose Tentativo de Futuros Issues (Sprint 13)
- `TECH-201`: Motor `LunarBaseCatchUpSim` en `SimCore` v2.0 (load shedding + interrupción de warp + benchmark `< 20 ms`).
- `TECH-202`: Esquema `SaveGameV2` retrocompatible + despertar seguro de bases en `SurfaceState` al cruzar `< 2 km`.
- `US-201`: Desplegar, inflar y conectar módulos de hábitat TransHab sobre el Polo Sur LOLA.
- `US-202`: Panel de gestión remota de bases lunares (prioridades de carga, alertas y estado de tripulación).

##### Plan de Implementación
1. Descongelar solo tras `QA-013` y refinar en 4 issues `<= 13 SP` bajo DoR.
2. Implementar `LunarBaseCatchUpSim` en `SimCore` v2.0 con pruebas `xUnit` de 30–365 días, *load shedding* y benchmark `< 20 ms`.
3. Extender `PersistenceService` a v2 (migración automática desde v1) y modelar el hábitat inflable TransHab `.glb` con animación de despliegue y anclaje `SurfaceState`.
4. Validar estrés de 30 días y aproximación física `< 2 km` sin explosiones en `QA-014`.

##### Alcance
- **Qué entra (In Scope):**
  - `LunarBaseCatchUpSim` (`SimCore` v2.0) con *load shedding* y freno automático de *Time Warp*.
  - Hábitats inflables tipo TransHab (> 3× volumen/masa) anclados en `SurfaceState`.
  - Panel de control de base y migración limpia de persistencia v1 → v2.
- **Qué queda fuera (Out of Scope):**
  - Generación eléctrica polar/nuclear detallada (`EPIC-007`), dosimetría (`EPIC-008`) y ECLSS completo (`EPIC-009`), que se acoplan como módulos de este motor.

##### Entregables
- Issues refinados de Sprint 13 bajo DoR
- `LunarBaseCatchUpSim.cs` (`SimCore` v2.0), `SaveGameV2`, `habitat_transhab.glb` y UI de base lunar

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Explosión de módulos desplegados cuando una nave se acerca a `< 2 km` y despierta la base en Jolt Physics sobre terreno LOLA. | Anclar todos los módulos de base como cuerpos `Grounded_Clamped` / `StaticBody3D` posicionados desde `SurfaceState` una vez cargado el `ConcavePolygonShape3D` subyacente. |
| Deriva de consistencia entre la simulación rápida `LunarBaseCatchUpSim` (sub-pasos de 5–15 min) y la simulación en tiempo real cuando el jugador visita la base. | Compartir exactamente los mismos evaluadores de potencia, térmica y ECLSS en `SimCore` v2.0 entre ambos modos y validar paridad `< 1 %` en tests de 30 días. |

##### Criterios de Aceptación
- [ ] Refinada en issues `<= 13 SP` bajo DoR solo tras aprobar `GATE-03` y `QA-013`.
- [ ] Avanzar 30 días lunares en `LunarBaseCatchUpSim` ejecuta en `< 20 ms` con `0` muertes silenciosas (interrumpiendo *Time Warp* ante cualquier alerta crítica).
- [ ] Ante déficit de energía, el *load shedding* desconecta cargas no críticas en orden estricto protegiendo el soporte vital.
- [ ] Hábitats inflables TransHab se despliegan, persisten en `SurfaceState` y despiertan en burbuja física `< 2 km` con `0` explosiones en `QA-014`.

##### Verificación QA
Pruebas de estrés de 30 días (`< 20 ms`), *load shedding* en cascada y carga de base `< 2 km` en `QA-014`.

##### Referencias
- `Simulador Espacial Realista en Godot.md (Sección 'Arquitectura de hábitats — TransHab')`
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 2.2 #8 y Sección 4: Fase 4 Cap. 2)`

---

<a id="epic-007"></a>
#### [EPIC-007] Épica: Red energética lunar (torres solares polares 2 m, wadis térmicos ~25 W/m2 y reactor FSP 40 kW)

| Campo | Valor |
| :--- | :--- |
| **ID** | `EPIC-007` |
| **Tipo** | Epic |
| **Épica** | EP-06 — Supervivencia Lunar: Base Polar, Energía, Radiación y ECLSS |
| **Feature** | FEAT-17 — Simulador Catch-Up Lunar, Hábitats Inflables y Energía Polar/Nuclear (Cap. 2) |
| **Milestone / Sprint** | `M4` / Sprint 13 |
| **Prioridad / Estado** | `P2` / `Backlog` |
| **Estimación / SP** | `320 h` / `21 SP` |
| **Dependencias** | `EPIC-006`, `US-010` |
| **Labels** | `P2-medio`, `tipo:epic`, `cap-2-fase-4`, `area:base-lunar-isru` |

##### Contexto de Negocio y Técnico
La energía define la geografía de la colonización lunar: mantener `40 kW` continuos durante una noche ecuatorial de `~350 h` (14 días terrestres) exige **`13,44 MWh`** (`17,5–20 MWh` con márgenes, masa prohibitiva en cohetes químicos). En contraste, elevar una torre solar apenas **`2 m`** en las crestas de Shackleton o Connecting Ridge C1 otorga **`85,5–88,0 %`** de iluminación anual reduciendo la oscuridad máxima a **`66 h`**, y un reactor nuclear **FSP / Kilopower (`40 kW` por 10 años)** libera por completo de la dependencia solar. `EPIC-007` acopla el *Horizon-Map* LOLA (`US-010`) a la red eléctrica y térmica de la base (`FEAT-17`).

##### Especificación Detallada
**[ÉPICA CONGELADA HASTA APROBAR `GATE-03` y `QA-013`]** Alcance técnico de la **Red Energética y Térmica Lunar**.

### 1. Componentes Energéticos y Térmicos Reales
- **Torres Solares Polares (`2 m` en 1:5 = `10 m` en 1:1 según manifiesto `TECH-014`):** muestrean en CPU el mismo *Horizon-Map* de 8 acimuts (`TECH-015`) tanto en tiempo real como dentro de `LunarBaseCatchUpSim`, reflejando fielmente el contraste dramático entre ecuador (`350 h` noche / `13,44 MWh`) y crestas de Shackleton (`66 h` máx. oscuridad).
- **Régimen Térmico Diviner (`30 K` PSR, `96–391 K` ecuador — salto `295 K`):** radiadores con eficiencia dependiente de temperatura ambiente/insolación y carga de calefacción nocturna.
- **Wadis Térmicos de Regolito Sinterizado:** almacenan calor diurno y liberan **`~25 W/m²`** continuos para mantener rovers y equipos sobre `243 K` durante eclipses/noches polares.
- **Reactor de Fisión Nuclear FSP (`40 kW` eléctricos continuos, 10 años):** independencia solar total a cambio de masa de lanzamiento, radiadores de rechazo térmico grandes y distancia mínima de seguridad radiológica respecto a los hábitats.

### 2. Desglose Tentativo de Futuros Issues (Sprint 13)
- `TECH-203`: Muestreo CPU del *Horizon-Map* + modelo térmico Diviner y red eléctrica DC en `LunarBaseCatchUpSim`.
- `US-203`: Desplegar torres solares polares, bancos de baterías/pilas de combustible y *wadis* térmicos (`25 W/m²`).
- `US-204`: Transportar, desplegar a distancia segura y operar el reactor nuclear FSP `40 kW` con radiadores térmicos.

##### Plan de Implementación
1. Descongelar solo tras `QA-013` y refinar en 3–4 issues `<= 13 SP` bajo DoR.
2. Implementar muestreo CPU del *Horizon-Map* (`2×RGBA8`) y solver de balance eléctrico/térmico (Diviner `30–391 K`, *wadis* `25 W/m²`, FSP `40 kW`) en `SimCore` v2.0 con tests `xUnit`.
3. Modelar torres solares, cables/nodos de red, *wadis* y reactor FSP `40 kW` con radiadores desplegables `.glb` y UI de telemetría energética.
4. Validar el contraste ecuador vs Shackleton y estabilidad de red en `QA-014`.

##### Alcance
- **Qué entra (In Scope):**
  - Torres solares acopladas al *Horizon-Map* LOLA en tiempo real y en *Catch-Up*.
  - Régimen térmico Diviner (`30 K` PSR, `96–391 K` ecuador), radiadores y *wadis* térmicos (`~25 W/m²`).
  - Reactor nuclear FSP `40 kW` (10 años) con radiadores y zona de exclusión radiológica.
- **Qué queda fuera (Out of Scope):**
  - Redes eléctricas de corriente alterna con simulación de impedancia compleja.
  - Construcción de *wadis* por sinterización in situ (la construcción manual con rover entra en `EPIC-011`).

##### Entregables
- Issues refinados de Sprint 13 bajo DoR
- `LunarPowerThermalNetwork.cs` (`SimCore` v2.0), assets `.glb` (torre solar, FSP 40 kW, wadi) y overlay energético

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Discrepancia entre la sombra visual del shader `LunarHorizonTerrain` y la generación solar calculada en CPU en `LunarBaseCatchUpSim`. | Leer exactamente las mismas dos texturas `horizon_map_0_3`/`4_7` y la misma ecuación `smoothstep(0,53°)` en CPU y GPU. |
| Rendimiento degradado en `LunarBaseCatchUpSim` si cada sub-paso de 5 min muestrea de forma ineficiente decenas de torres solares contra el *Horizon-Map*. | Pre-cachear el perfil angular de 8 acimuts `(float[8])` en el momento de anclar cada torre solar fija, reduciendo la evaluación a una interpolación O(1) sin acceso a textura. |

##### Criterios de Aceptación
- [ ] Refinada en issues `<= 13 SP` bajo DoR solo tras aprobar `GATE-03` y `QA-013`.
- [ ] La generación de torres solares en Shackleton vs ecuador reproduce fielmente la ventaja polar (`~66 h` oscuridad máx. vs `~350 h` / `13,44 MWh`) usando el *Horizon-Map* LOLA.
- [ ] Los extremos térmicos (`30 K` PSR, `96–391 K` ecuador) gobiernan la demanda de calefacción, radiadores y rendimiento de *wadis* (`~25 W/m²`).
- [ ] El reactor FSP `40 kW` entrega potencia continua independiente del Sol respetando disipación por radiadores y distancia de seguridad en `QA-014`.

##### Verificación QA
Pruebas comparativas ecuador vs Shackleton, balance térmico Diviner y operación FSP 40 kW en `QA-014`.

##### Referencias
- `Simulador Espacial Realista en Godot.md (Secciones 'Extremos térmicos' y 'Energía nocturna — FSP 40 kW')`
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 2.2 #6 y Sección 4: Fase 4 Cap. 2)`

---

<a id="epic-008"></a>
#### [EPIC-008] Épica: Dosimetría de radiación lunar (GCR 1.369 uSv/d, alertas SPE 30 min) y blindaje de agua/regolito

| Campo | Valor |
| :--- | :--- |
| **ID** | `EPIC-008` |
| **Tipo** | Epic |
| **Épica** | EP-06 — Supervivencia Lunar: Base Polar, Energía, Radiación y ECLSS |
| **Feature** | FEAT-18 — Dosimetría de Radiación GCR/SPE y Soporte Vital Cerrado ECLSS (Cap. 2) |
| **Milestone / Sprint** | `M4` / Sprint 14 |
| **Prioridad / Estado** | `P2` / `Backlog` |
| **Estimación / SP** | `300 h` / `21 SP` |
| **Dependencias** | `EPIC-006` |
| **Labels** | `P2-medio`, `tipo:epic`, `cap-2-fase-4`, `area:base-lunar-isru` |

##### Contexto de Negocio y Técnico
Sin atmósfera ni magnetosfera, la superficie lunar expone a la tripulación a **`1.369 µSv/día`** de rayos cósmicos galácticos (GCR, medición directa del dosímetro **LND de Chang'e 4**, `~2,6×` la ISS, equivalente a `380–500 mSv/año` frente al límite de carrera NASA de `~600 mSv`) más eventos súbitos de partículas solares (**SPE**). `EPIC-008` convierte esta física real en una mecánica de supervivencia y arquitectura progresiva en `M4` (`FEAT-18`).

##### Especificación Detallada
**[ÉPICA CONGELADA HASTA APROBAR `GATE-03` y `QA-013`]** Alcance técnico de **Dosimetría de Radiación Lunar (GCR/SPE) y Blindaje Progresivo**.

### 1. Modelo Dosimétrico Real (`LunarRadiationModel.cs` en `SimCore` v2.0)
- **GCR continuo:** dosis base `1.369 µSv/día` (`~57,1 µSv/h`) en superficie descubierta, modulada por el ciclo solar y atenuada por densidad de columna de blindaje (`g/cm²`). Registro acumulado por astronauta con alertas al acercarse al límite profesional de **`600 mSv`**.
- **Curva física de blindaje de regolito (efecto de radiación secundaria):**
  - Espesores pequeños mal dimensionados (`~15–40 cm`) producen **radiación secundaria (neutrones/cascadas)** al interactuar los GCR con la roca, aumentando brevemente la dosis efectiva y enseñando física real.
  - **`80 cm` de regolito:** umbral recomendado por los investigadores del experimento LND para estancias de varios meses.
  - **`2,0 m` (`~300 g/cm²`):** blindaje de asentamiento permanente que reduce la dosis rutinaria muy por debajo de los límites de carrera.
- **Tormentas Solares (SPE):** evento estocástico determinista que dispara una **alerta temprana de 30 minutos**, frena automáticamente el *Time Warp* y exige evacuar a toda la tripulación (EVA o hábitat) hacia el **refugio contra tormentas con camisa de agua (`5–7,6 cm` ≈ `+12 g/cm²`)** con autonomía de **`72 horas`**.

### 2. Desglose Tentativo de Futuros Issues (Sprint 14)
- `TECH-204`: Modelo dosimétrico `GCR/SPE` + curva de atenuación/secundarios por `g/cm²` en `SimCore` v2.0 + tests `xUnit`.
- `US-205`: Sistema de alertas SPE (`30 min`), freno de *Time Warp* y evacuación a refugio de camisa de agua (`72 h`).
- `US-206`: Ficha médica/dosimétrica por astronauta y acoplamiento con cobertura progresiva de regolito (`80 cm → 2 m`).

##### Plan de Implementación
1. Descongelar solo tras `QA-013` y refinar en 3 issues `<= 13 SP` bajo DoR.
2. Implementar `LunarRadiationModel.cs` en `SimCore` v2.0 calibrado contra Chang'e 4 LND (`1.369 µSv/día`), curva de secundarios en regolito y generador de tormentas SPE.
3. Integrar alertas SPE de `30 min` con interrupción de *Time Warp*, refugio de agua de `72 h` en hábitats TransHab y ficha dosimétrica de tripulación.
4. Validar balances LND, penalización de espesores intermedios y protocolo SPE en `QA-014`.

##### Alcance
- **Qué entra (In Scope):**
  - Dosimetría diaria GCR (`1.369 µSv/día`, límite `600 mSv`) por astronauta.
  - Tormentas SPE con aviso de `30 min`, freno automático de *Time Warp* y refugio de agua `72 h`.
  - Modelo de atenuación por `g/cm²` incluyendo radiación secundaria en espesores subóptimos y umbrales `80 cm` / `2 m`.
- **Qué queda fuera (Out of Scope):**
  - Simulación Monte Carlo de transporte de partículas (Geant4) en tiempo real — se usan curvas tabuladas físicas.
  - Excavación/enterramiento con rovers (se conecta en `M5` `EPIC-011`).

##### Entregables
- Issues refinados de Sprint 14 bajo DoR
- `LunarRadiationModel.cs` (`SimCore` v2.0), tests `xUnit` LND y UI dosimétrica/alertas SPE

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Tormenta SPE que mata a la tripulación instantáneamente durante `Time Warp 100.000×` sin dar oportunidad de reaccionar. | Frenar obligatoriamente el *Time Warp* a `1×` exactamente al inicio de la ventana de advertencia de `30 min`, con botón rápido *Evacuar a Refugio*. |
| Inconsistencia visual/numérica entre el espesor de regolito depositado sobre un hábitat y la atenuación radiológica aplicada. | Derivar la densidad de columna `g/cm²` directamente desde el mismo campo `RegolithCoverMeters` de `SurfaceState` v2 que controla la malla paramétrica de cobertura. |

##### Criterios de Aceptación
- [ ] Refinada en issues `<= 13 SP` bajo DoR solo tras aprobar `GATE-03` y `QA-013`.
- [ ] La dosimetría sin blindaje reproduce `1.369 µSv/día` (Chang'e 4 LND) y rastrea la dosis acumulada de cada astronauta hacia el límite de `600 mSv`.
- [ ] Toda alerta SPE frena automáticamente el *Time Warp* otorgando `30 min` para refugiar a la tripulación en el módulo con camisa de agua (`72 h`).
- [ ] La curva de blindaje refleja el repunte por radiación secundaria en espesores intermedios inadecuados y la protección óptima a `80 cm` y `2 m` en `QA-014`.

##### Verificación QA
Validación `xUnit` de curvas LND/g·cm² y pruebas de interrupción de *Time Warp* ante SPE de `30 min` en `QA-014`.

##### Referencias
- `Simulador Espacial Realista en Godot.md (Sección 'Radiación espacial, energía nocturna y arquitectura de hábitats')`
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 2.1 y Sección 4: Fase 4 Cap. 2)`

---

<a id="epic-009"></a>
#### [EPIC-009] Épica: Soporte vital cerrado ECLSS (NASA BVAD) Tiers 1-3: O2, CO2, H2O 98 % BPA, Sabatier, Bosch y cultivos

| Campo | Valor |
| :--- | :--- |
| **ID** | `EPIC-009` |
| **Tipo** | Epic |
| **Épica** | EP-06 — Supervivencia Lunar: Base Polar, Energía, Radiación y ECLSS |
| **Feature** | FEAT-18 — Dosimetría de Radiación GCR/SPE y Soporte Vital Cerrado ECLSS (Cap. 2) |
| **Milestone / Sprint** | `M4` / Sprint 14 |
| **Prioridad / Estado** | `P2` / `Backlog` |
| **Estimación / SP** | `420 h` / `21 SP` |
| **Dependencias** | `EPIC-006`, `EPIC-007` |
| **Labels** | `P2-medio`, `tipo:epic`, `cap-2-fase-4`, `area:base-lunar-isru`, `area:simcore` |

##### Contexto de Negocio y Técnico
Sostener una tripulación humana en la Luna sin enviar cientos de toneladas anuales desde la Tierra (`167 t/t`) obliga a cerrar progresivamente los lazos de oxígeno, CO₂, agua y alimentos. `EPIC-009` implementa el sistema de soporte vital **ECLSS** basado exactamente en las tasas diarias del documento **NASA BVAD** y la progresión real `Tier 1 (Apollo)` → `Tier 2 (ISS 98 % agua BPA + Sabatier)` → `Tier 3 (Reactor Bosch + cultivos)` (`FEAT-18`).

##### Especificación Detallada
**[ÉPICA CONGELADA HASTA APROBAR `GATE-03` y `QA-013`]** Alcance técnico del **Soporte Vital Cerrado ECLSS (NASA BVAD)**.

### 1. Balances Másicos Diarios Exactos por Astronauta (NASA BVAD)
- **Oxígeno (`O₂`):** **`0,82–0,89 kg/día`** consumidos (`+0,011 kg/día` por fugas de casco).
- **Dióxido de carbono (`CO₂`):** **`1,04–1,08 kg/día`** exhalados.
- **Agua (`H₂O`):** **`4,35 kg/día`** totales (`2,0` bebida, `0,5` rehidratación, `0,4` higiene, `0,3` inodoro, resto comida/metabólica).
- **Alimentos:** **`1,83–2,39 kg/día`** empaquetados (`1,51 kg` consumidos).

### 2. Progresión en 3 Tiers Tecnológicos
- **Tier 1 — Lazo Abierto (Apollo):** tanques presurizados (`+0,4 kg` tanque/kg O₂, `+0,2 kg` tanque/kg H₂O), cartuchos desechables `LiOH` (`~1,1–1,5 kg/persona-día`), raciones 100 % terrestres.
- **Tier 2 — Regenerativo (ISS):** electrólisis `OGA` (`3,57 kW` activos), captura `CDRA` + **reactor Sabatier** (`42–51 %` recuperación O₂ desde CO₂ venteando o almacenando `CH₄`), destilación + **Procesador de Salmuera (BPA)** logrando **`98 %` de recuperación de agua** (hito NASA junio 2023, recortando pérdidas en 2/3 frente al 94 %).
- **Tier 3 — Base Lunar Avanzada:** **Reactor Bosch** ($\text{CO}_2 + 2\text{H}_2 \to \text{C}_{(s)} + 2\text{H}_2\text{O}$, `> 75–100 %` recuperación O₂; `378,5 kg` de carbono sólido en 730 días para 4 tripulantes vs `552,6 kg` de CH₄ en Sabatier, exigiendo mantenimiento por ensuciamiento del catalizador `~1 kg/día`) + reposición de agua desde hielo PSR + **cultivos biorregenerativos** (gestionando hasta `6,66 kg/día` de biomasa no comestible).

### 3. Desglose Tentativo de Futuros Issues (Sprint 14)
- `TECH-205`: Motor estequiométrico `EclssBvadSimulator.cs` (Tiers 1–3) acoplado a `LunarBaseCatchUpSim` + tests `xUnit` de conservación de masa.
- `US-207`: Operar módulos ECLSS Tier 1 (LiOH) y Tier 2 (OGA/CDRA/Sabatier/BPA 98 %) con balances en vivo.
- `US-208`: Operar Reactor Bosch (con limpieza de catalizador de carbono) e invernadero biorregenerativo (reciclaje de biomasa).

##### Plan de Implementación
1. Descongelar solo tras `QA-013` y refinar en 3–4 issues `<= 13 SP` bajo DoR.
2. Implementar `EclssBvadSimulator.cs` en `SimCore` v2.0 con balances másicos exactos NASA BVAD y estequiometría verificada en `SimCore.Tests` (Tiers 1, 2 y 3).
3. Acoplar consumos eléctricos (p. ej. OGA `3,57 kW`) al *load shedding* de `LunarBaseCatchUpSim` y modelar módulos ECLSS/invernadero `.glb` + dashboard de consumibles.
4. Auditar conservación de masas en simulaciones de 30–730 días en `QA-014`.

##### Alcance
- **Qué entra (In Scope):**
  - Balances diarios NASA BVAD exactos (`O₂`, `CO₂`, `H₂O`, alimentos).
  - Progresión completa Tiers 1, 2 (BPA `98 %` + Sabatier) y 3 (Bosch + catalizador + cultivos/biomasa).
  - Integración eléctrica y de alertas con `LunarBaseCatchUpSim`.
- **Qué queda fuera (Out of Scope):**
  - Simulación biológica celular individual de plantas.
  - Cadena de extracción de agua desde hielo PSR (entra en `M5` `EPIC-012` y se conecta al tanque de reposición).

##### Entregables
- Issues refinados de Sprint 14 bajo DoR
- `EclssBvadSimulator.cs` (`SimCore` v2.0), tests `xUnit` BVAD y módulos/UI de soporte vital

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Deriva de masa en lazos cerrados por errores de redondeo tras 730 días de simulación. | Integrar inventarios en `double` verificando balance estequiométrico atómico (`H`, `O`, `C`) en tests unitarios de 730 días para 4 tripulantes. |
| Complejidad de interfaz abrumadora al mostrar decenas de flujos químicos simultáneos (O₂, CO₂, H₂O, salmuera, CH₄, carbono, biomasa). | Organizar el dashboard ECLSS en 4 indicadores primarios de autonomía en días (`O₂`, `H₂O`, `CO₂`, `Comida`) con vista desplegable de ingeniería para los subprocesos. |

##### Criterios de Aceptación
- [ ] Refinada en issues `<= 13 SP` bajo DoR solo tras aprobar `GATE-03` y `QA-013`.
- [ ] Tests `xUnit` confirman conservación exacta de balances diarios NASA BVAD (`0,82–0,89 kg O₂`, `1,04–1,08 kg CO₂`, `4,35 kg H₂O`, `1,83–2,39 kg` alimentos) en Tiers 1, 2 y 3.
- [ ] El procesador BPA logra `98 %` de recuperación hídrica y el reactor Bosch reproduce la ventaja sobre Sabatier exigiendo mantenimiento de catalizador de carbono (`~1 kg/día`).
- [ ] Los cultivos generan biomasa no comestible (`<= 6,66 kg/día`) integrada al reciclaje y validada en `QA-014`.

##### Verificación QA
Auditoría `xUnit` de conservación BVAD de 730 días y pruebas integradas en `LunarBaseCatchUpSim` durante `QA-014`.

##### Referencias
- `Simulador Espacial Realista en Godot.md (Sección 'Soporte vital cerrado ECLSS — tabla NASA BVAD')`
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 2.1 y Sección 4: Fase 4 Cap. 2)`

---

<a id="qa-014"></a>
#### [QA-014] QA Milestone M4: Estrés de LunarBaseCatchUpSim (30 días), fallos en cascada, SPE 30 min y balances BVAD

| Campo | Valor |
| :--- | :--- |
| **ID** | `QA-014` |
| **Tipo** | QA Task |
| **Épica** | EP-06 — Supervivencia Lunar: Base Polar, Energía, Radiación y ECLSS |
| **Feature** | FEAT-18 — Dosimetría de Radiación GCR/SPE y Soporte Vital Cerrado ECLSS (Cap. 2) |
| **Milestone / Sprint** | `M4` / Sprint 14 |
| **Prioridad / Estado** | `P1` / `Backlog` |
| **Estimación / SP** | `100 h` / `13 SP` |
| **Dependencias** | `EPIC-008`, `EPIC-009` |
| **Labels** | `P1-alto`, `tipo:qa`, `cap-2-fase-4`, `area:qa`, `area:base-lunar-isru` |

##### Contexto de Negocio y Técnico
Al concluir el Milestone **`M4`** (Base Lunar Inicial: `LunarBaseCatchUpSim`, TransHab, red energética polar/FSP, radiación GCR/SPE y ECLSS NASA BVAD), el mayor riesgo es la interacción en cascada bajo *Time Warp* acelerado (muertes silenciosas, fallos de *load shedding*, deriva estequiométrica o explosiones al acercarse `< 2 km` a la base). `QA-014` valida integralmente todo `M4` antes de abrir Rovers e ISRU (`M5`).

##### Especificación Detallada
Ejecutar el plan formal de QA de cierre del Milestone **`M4`** (`EPIC-006`..`EPIC-009`).

### Matriz de Casos de Prueba (`QA-014`)
| ID | Área | Escenario / Entrada | Herramienta | Umbral / Resultado Esperado |
| :--- | :--- | :--- | :--- | :--- |
| **TC-01** | Estrés Catch-Up | Simular 30 días y 365 días lunares en `LunarBaseCatchUpSim` (ecuador vs Shackleton) | `SimCore.Tests` + benchmark | 30 días en **`< 20 ms`**, `0` muertes silenciosas sin freno de *Time Warp* |
| **TC-02** | Fallos en Cascada | Desconectar torre solar en noche polar → caída batería → secuencia *load shedding* | `LunarBaseCatchUpSim` + Godot | Corte estricto ISRU → Crio → Aux → **ECLSS protegido** + alerta clara |
| **TC-03** | Tormenta SPE | Disparar SPE durante *Time Warp* `100.000×` con astronauta en EVA → evacuación a refugio agua `72 h` | Godot 4.7.2 + `LunarRadiationModel` | Freno inmediato a `1×`, ventana `30 min`, atenuación `80 cm`/`2 m` y secundarios verificados |
| **TC-04** | Balances BVAD | Simulación de 730 días para 4 astronautas en Tiers 1, 2 (BPA 98 %/Sabatier) y 3 (Bosch/cultivos) | `SimCore.Tests` (`xUnit`) | Conservación exacta de masas BVAD, `378,5 kg C` Bosch vs `552,6 kg CH₄` Sabatier |
| **TC-05** | Burbuja Física Base | Volar nave desde LLO hasta aterrizar a `200 m` de una base TransHab+FSP desplegada + `F5`/`F9` | Godot 4.7.2 + RenderDoc | Despertar Jolt `< 2 km` con `0` explosiones/deslizamientos, VRAM `<= 4,8 GB`, `>= 60 FPS` |

### Plantilla de Evidencia (`docs/qa/QA-014_m4_report.md`)
- Commit hash, tabla `TC-01`..`TC-05`, benchmark `< 20 ms`, auditoría BVAD/LND y cierre con `0` bugs `P0`/`P1`.

##### Plan de Implementación
1. Descongelar y detallar casos exactos al refinarse Sprints 13–14.
2. Correr suite `dotnet test` verificando `TC-01`, `TC-02` unitario y `TC-04` (730 días BVAD + curvas LND).
3. Ejecutar en Godot 4.7.2 el escenario de tormenta SPE bajo `100.000×` (`TC-03`) y la aproximación orbital `< 2 km` a una base desplegada sobre LOLA (`TC-05`).
4. Medir VRAM/FPS/GC en RTX 3050, cerrar cualquier `P0`/`P1` y publicar `docs/qa/QA-014_m4_report.md`.

##### Alcance
- **Qué entra (In Scope):**
  - Auditoría completa de `EPIC-006`..`EPIC-009` (`TC-01`..`TC-05`).
  - Pruebas de estrés temporal, fallos en cascada y estabilidad física de bases en burbuja `< 2 km`.
- **Qué queda fuera (Out of Scope):**
  - Pruebas de rovers, sinterización e industria ISRU (`QA-015`).

##### Entregables
- `docs/qa/QA-014_m4_report.md` con evidencias `TC-01`..`TC-05` y cierre de `M4`

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Omitir la prueba combinada de 'aterrizar cerca de la base' dejando sin detectar saltos de LOD o explosiones al despertar `StaticBody3D`/`Grounded_Clamped`. | Exigir `TC-05` completo desde LLO hasta superficie `< 200 m` de la base + `F5`/`F9` como condición obligatoria de cierre. |
| Pruebas de `LunarBaseCatchUpSim` que solo validan estado estacionario feliz sin probar fallos múltiples simultáneos (noche polar + avería de reactor + alerta SPE). | Incluir en `TC-02` y `TC-03` un escenario compuesto de estrés extremo verificando que el freno de *Time Warp* y el *load shedding* responden deterministamente. |

##### Criterios de Aceptación
- [ ] Simulaciones de 30 días lunares en `LunarBaseCatchUpSim` ejecutan en `< 20 ms` con `0` muertes silenciosas y *load shedding* verificado en cascada.
- [ ] Interrupción de *Time Warp* `100.000×` ante SPE otorga ventana real de `30 min` hacia refugio `72 h`, y la curva LND (`1.369 µSv/día`, secundarios, `80 cm`, `2 m`) pasa al 100 %.
- [ ] Aproximarse desde LLO a `< 2 km` de una base polar desplegada despierta los módulos en Jolt con `0` explosiones ni deslizamientos respetando VRAM `<= 4,8 GB`.
- [ ] 100 % de los balances NASA BVAD verificados en `xUnit`; `docs/qa/QA-014_m4_report.md` cierra con `0` bugs `P0`/`P1`.

##### Verificación QA
Auto-verificado mediante acta `docs/qa/QA-014_m4_report.md`, `dotnet test` y mediciones RenderDoc/VS 2026.

##### Referencias
- `docs/backlog/DOR_Y_DOD.md (Sección 5: Estrategia de QA)`
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 4: Fase 4 Cap. 2)`

---

### Milestone `M5` — M5 — Cap. 2 / Fase 5: Rovers, Terramecánica, ISRU y Puerto Espacial

<a id="epic-010"></a>
#### [EPIC-010] Épica: Rovers lunares con terramecánica de regolito y degradación por polvo electrostático/abrasivo

| Campo | Valor |
| :--- | :--- |
| **ID** | `EPIC-010` |
| **Tipo** | Epic |
| **Épica** | EP-07 — Industria Lunar ISRU, Rovers y Puerto Espacial Autosuficiente |
| **Feature** | FEAT-19 — Rovers con Terramecánica, Polvo Abrasivo y Construcción Local (Cap. 2) |
| **Milestone / Sprint** | `M5` / Sprint 15 |
| **Prioridad / Estado** | `P3` / `Backlog` |
| **Estimación / SP** | `360 h` / `21 SP` |
| **Dependencias** | `QA-014` |
| **Labels** | `P3-bajo`, `tipo:epic`, `cap-2-fase-5`, `area:base-lunar-isru`, `area:fisica-jolt` |

##### Contexto de Negocio y Técnico
Para explotar hielo en cráteres PSR (`30 K`) situados a kilómetros de las crestas iluminadas de Shackleton/C1 y mover cargas entre módulos de la base, el jugador necesita **rovers lunares** con física de suelo real. El regolito lunar tiene densidad `1,53–1,63 g/cm³`, cohesión casi nula (`0–0,34 kPa`), ángulo de fricción interna `35° ± 4°`, gravedad `1,625 m/s²` y polvo electrostático extremadamente abrasivo levantado por ruedas y plumas de aterrizaje. `EPIC-010` abre el Milestone **`M5`** (`FEAT-19`).

##### Especificación Detallada
**[ÉPICA CONGELADA HASTA APROBAR `GATE-03` y `QA-014`]** Alcance técnico de **Rovers Lunares con Terramecánica y Degradación por Polvo Abrasivo**.

### 1. Terramecánica Lunar en Jolt Physics (`1,625 m/s²`)
- Modelo Bekker-Wong simplificado por rueda en `SimCore`/`GodotGame`: tracción máxima, deslizamiento (*slip ratio*) y resistencia a la rodadura/hundimiento dependientes de densidad (`1,53–1,63 g/cm³`), baja cohesión (`0–0,34 kPa`), ángulo de fricción `35° ± 4°` y pendiente LOLA (`ConcavePolygonShape3D` aprovechando la supresión de bordes internos de Jolt).
- Operación térmica en PSR (`30 K`): consumo de calefactores de baterías/actuadores, dependencia de *wadis* (`25 W/m²`) o RTG/pilas de combustible para expediciones largas dentro de cráteres helados.

### 2. Polvo Electrostático y Eyección por Plumas de Aterrizaje
- Acumulación progresiva de polvo abrasivo sobre paneles solares, radiadores y juntas móviles, degradando eficiencia térmica/eléctrica y exigiendo limpieza EVA o escudos electrostáticos.
- **Daño por pluma en suelo sin pavimentar:** aterrizar un cohete cerca de la base (`< 150 m`) sin pista sinterizada (`EPIC-011`) proyecta partículas a alta velocidad dañando paneles, radiadores y visores adyacentes.

### 3. Desglose Tentativo de Futuros Issues (Sprint 15)
- `TECH-301`: Modelo de terramecánica lunar (tracción/hundimiento) y acumulación/daño por polvo en `SimCore`.
- `US-301`: Diseñar/desplegar rovers en el VAB y conducirlos sobre pendientes LOLA y cráteres PSR (`30 K`).
- `US-302`: Mitigar degradación de polvo en base y gestionar zonas de exclusión de pluma hasta pavimentar pistas.

##### Plan de Implementación
1. Descongelar solo tras `QA-014` y refinar en 3–4 issues `<= 13 SP` bajo DoR.
2. Implementar modelo de ruedas/terramecánica Bekker-Wong simplificado y modelo de polvo abrasivo/eyección de pluma en `SimCore` + tests `xUnit`.
3. Añadir piezas modulares de rover (chasis, ruedas de malla metálica, tolva de regolito, faros LED de alto contraste para PSR `30 K`) en catálogo `.glb`.
4. Probar recorrido completo borde Shackleton ↔ cráter PSR `30 K` sin colisiones fantasma de bordes Jolt en `QA-015`.

##### Alcance
- **Qué entra (In Scope):**
  - Rovers modulares con terramecánica lunar realista (`1,625 m/s²`, cohesión `0–0,34 kPa`, fricción `35° ± 4°`).
  - Gestión térmica en excursiones a PSR (`30 K`) y faros para oscuridad total.
  - Degradación por polvo electrostático y daño por eyección de plumas sobre suelo sin sinterizar.
- **Qué queda fuera (Out of Scope):**
  - Simulación granular DEM de millones de partículas de polvo.
  - Construcción de pistas sinterizadas y excavación (`EPIC-011`).

##### Entregables
- Issues refinados de Sprint 15 bajo DoR
- `LunarTerramechanics.cs`, `DustDegradationModel.cs`, `RoverVehicleController.cs` y piezas `.glb` de rover

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Vuelco incontrolable o rebotes fantasma del rover al cruzar aristas entre triángulos de `ConcavePolygonShape3D` en baja gravedad. | Aprovechar detección mejorada de bordes internos de Jolt Physics (`Simulador Espacial Realista en Godot.md`), usar suspensión con amortiguación calibrada a `1,625 m/s²` y verificar en `QA-015`. |
| Caída severa de FPS si se simulan partículas pesadas de polvo para las 6 ruedas y la pluma simultáneamente sobre la RTX 3050. | Usar efectos GPU ligeros con *budget* estricto de overdraw y auditar `>= 60 FPS` a 1080p en `QA-015`. |

##### Criterios de Aceptación
- [ ] Refinada en issues `<= 13 SP` bajo DoR solo tras aprobar `GATE-03` y `QA-014`.
- [ ] La conducción en pendientes LOLA refleja baja tracción/cohesión real (`35° ± 4°`) y demanda térmica en cráteres PSR (`30 K`) sin traspasar terreno ni volcar por bordes internos de Jolt.
- [ ] El polvo acumulado degrada mediblemente paneles y radiadores, y aterrizar cerca de la base sin pista sinterizada causa daño por eyección de pluma.
- [ ] Validado en recorrido Shackleton ↔ PSR durante `QA-015`.

##### Verificación QA
Pruebas de conducción en pendientes LOLA y PSR `30 K`, degradación por polvo y eyección de pluma en `QA-015`.

##### Referencias
- `Simulador Espacial Realista en Godot.md (Sección 'Extremos térmicos, polvo abrasivo y terramecánica')`
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 4: Fase 5 Cap. 2)`

---

<a id="epic-011"></a>
#### [EPIC-011] Épica: Excavación sin vóxeles, sinterización solar 3D y hormigón geopolímero Lunamer (98 % regolito)

| Campo | Valor |
| :--- | :--- |
| **ID** | `EPIC-011` |
| **Tipo** | Epic |
| **Épica** | EP-07 — Industria Lunar ISRU, Rovers y Puerto Espacial Autosuficiente |
| **Feature** | FEAT-19 — Rovers con Terramecánica, Polvo Abrasivo y Construcción Local (Cap. 2) |
| **Milestone / Sprint** | `M5` / Sprint 15 |
| **Prioridad / Estado** | `P3` / `Backlog` |
| **Estimación / SP** | `340 h` / `21 SP` |
| **Dependencias** | `EPIC-008`, `EPIC-010` |
| **Labels** | `P3-bajo`, `tipo:epic`, `cap-2-fase-5`, `area:base-lunar-isru`, `area:terreno-lola` |

##### Contexto de Negocio y Técnico
En `ADR-005` se prohibió `Zylann/godot_voxel` para evitar compilaciones custom en C++ del motor. Sin embargo, la base lunar madura necesita excavar regolito para cubrir hábitats hasta **`2 m`** (`EPIC-008`), **sinterizar pistas de aterrizaje** (`1.050–1.300 °C`) que eliminen la eyección destructiva de polvo (`EPIC-010`) y construir bóvedas estructurales con hormigón geopolímero **Lunamer** (`98 %` regolito + `2 %` activador, `> 90 MPa`). `EPIC-011` resuelve la construcción local 100 % en C# sin vóxeles (`FEAT-19`).

##### Especificación Detallada
**[ÉPICA CONGELADA HASTA APROBAR `GATE-03` y `QA-014`]** Alcance técnico de **Excavación sin Vóxeles, Sinterización Solar 3D y Hormigón Geopolímero Lunamer**.

### 1. Arquitectura Sin Vóxeles (`ADR-005`)
- **Deformación controlada de hojas locales del quadtree:** capas de desplazamiento delta (`HeightDeltaPatch`) sobre hojas `ConcavePolygonShape3D` locales (persistidas en `SurfaceState` v2) para nivelado de terreno, trincheras y bancos de préstamo de regolito.
- **Mallas paramétricas progresivas:** depósitos de cobertura de regolito sobre hábitats (`0 cm → 80 cm → 2,0 m`) que actualizan simultáneamente la geometría visual y la densidad de columna `g/cm²` en `LunarRadiationModel` (`EPIC-008`).

### 2. Procesos Constructivos Reales
- **Sinterización Solar 3D (lente Fresnel / microondas, `1.050–1.300 °C`):** cero consumibles terrestres; produce ladrillos, bermas antipolvo y **pistas pavimentadas** (`< 5 MPa` inicial, suficiente para suprimir al 100 % el daño por eyección de plumas al aterrizar/despegar).
- **Hormigón Geopolímero 'Lunamer':** **`98 %` regolito local + `2 %` activador alcalino/fibra de basalto importados** (`20 MPa` en 4 h, `> 90 MPa` a 28 días, `< 5 %` pérdida tras 180 ciclos térmicos) para bóvedas y muros estructurales de altísima eficiencia másica.

### 3. Desglose Tentativo de Futuros Issues (Sprint 15)
- `TECH-302`: Capa `HeightDeltaPatch` sobre `PlanetQuadtreeLOD`/`TerrainColliderStreamer` + persistencia sin `godot_voxel`.
- `US-303`: Excavar/depositar regolito sobre hábitats (`0 → 80 cm → 2 m`) actualizando blindaje radiológico en vivo.
- `US-304`: Construir pistas sinterizadas antipolvo (`1.050–1.300 °C`) y bóvedas estructurales `Lunamer` (`98 %` regolito).

##### Plan de Implementación
1. Descongelar solo tras `QA-014` y refinar en 3–4 issues `<= 13 SP` bajo DoR.
2. Implementar `HeightDeltaPatch` en `SimCore`/`GodotGame` preservando paridad CPU/malla/colisionador (`< 0,15 m`) y amortización `1 shape/frame`.
3. Implementar los rovers/módulos de excavación, sinterizador solar y construcción `Lunamer` acoplados a `LunarRadiationModel` y `DustDegradationModel`.
4. Validar integridad de colisionadores tras deformación, supresión de polvo en pistas y blindaje `2 m` en `QA-015`.

##### Alcance
- **Qué entra (In Scope):**
  - Excavación y cobertura de regolito mediante `HeightDeltaPatch` y mallas progresivas (cero `godot_voxel`).
  - Sinterización solar 3D (`1.050–1.300 °C`) para pistas antipolvo y bermas.
  - Construcción con hormigón `Lunamer` (`98 %` regolito + `2 %` activador).
- **Qué queda fuera (Out of Scope):**
  - Túneles subterráneos arbitrarios en 3D volumétrico (requerirían vóxeles, excluidos por `ADR-005`).

##### Entregables
- Issues refinados de Sprint 15 bajo DoR
- `HeightDeltaPatch.cs`, módulos constructivos `.glb` (sinterizador, bóveda Lunamer, pista) y tests `xUnit`

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Deformar terreno justo bajo un hábitat ya anclado dejándolo flotando o enterrado. | Definir zonas de exclusión de excavación bajo huellas de edificios existentes permitiendo solo adición de cobertura superior sobre hábitats. |
| Picos BVH `> 4 ms` al recalcular el `ConcavePolygonShape3D` cada frame mientras un rover excava continuamente. | Acumular cambios de `HeightDeltaPatch` y amortizar la reconstrucción del colisionador local a intervalos discretos (`<= 1` actualización cada `0,5 s` en `ThreadPool`). |

##### Criterios de Aceptación
- [ ] Refinada en issues `<= 13 SP` bajo DoR solo tras aprobar `GATE-03` y `QA-014`.
- [ ] La excavación y cobertura progresiva hasta `2 m` operan sobre `PlanetQuadtreeLOD` sin recompilar Godot ni usar `godot_voxel`, actualizando el blindaje de `LunarRadiationModel`.
- [ ] Las pistas sinterizadas suprimen completamente el daño por eyección de pluma al aterrizar y despegar.
- [ ] Las estructuras `Lunamer` (`98 %` regolito + `2 %` activador) reducen drásticamente la masa importada y se validan en `QA-015`.

##### Verificación QA
Pruebas de integridad de colisionadores tras deformación, supresión de polvo en pista y blindaje `2 m` en `QA-015`.

##### Referencias
- `Simulador Espacial Realista en Godot.md (Sección 'Cadenas industriales ISRU — Sinterización solar y Lunamer')`
- `docs/adr/ADR-005 (Sin godot_voxel)`

---

<a id="epic-012"></a>
#### [EPIC-012] Épica: Cadenas químicas ISRU (hielo PSR 30 K, ilmenita, carbotérmica, FFC-Cambridge y MOE)

| Campo | Valor |
| :--- | :--- |
| **ID** | `EPIC-012` |
| **Tipo** | Epic |
| **Épica** | EP-07 — Industria Lunar ISRU, Rovers y Puerto Espacial Autosuficiente |
| **Feature** | FEAT-20 — Cadenas Industriales ISRU y Puerto Espacial Lunar Autosuficiente (Cap. 2) |
| **Milestone / Sprint** | `M5` / Sprint 16 |
| **Prioridad / Estado** | `P3` / `Backlog` |
| **Estimación / SP** | `440 h` / `21 SP` |
| **Dependencias** | `EPIC-009`, `EPIC-010` |
| **Labels** | `P3-bajo`, `tipo:epic`, `cap-2-fase-5`, `area:base-lunar-isru`, `area:materiales` |

##### Contexto de Negocio y Técnico
El oxígeno representa `> 75 %` de la masa de propelente en Methalox y **`> 85 %` en Hydrolox**, y el regolito lunar está compuesto en ~40–45 % por oxígeno enlazado en óxidos (`FeO`, `SiO₂`, `TiO₂`), mientras los cráteres PSR como Cabeus albergan **`5,6 ± 2,9 %` de hielo de agua** (medición NASA LCROSS). `EPIC-012` implementa las **5 cadenas químicas ISRU** reales para romper la tiranía de `167 t/t` desde la Tierra (`M5` / `FEAT-20`).

##### Especificación Detallada
**[ÉPICA CONGELADA HASTA APROBAR `GATE-03` y `QA-014`]** Alcance técnico de las **5 Cadenas Industriales ISRU**.

### 1. Las 5 Cadenas Químicas Reales (`IsruProcessEngine.cs` en `SimCore` v2.0)
1. **Extracción Térmica de Hielo PSR (`30 K`):** procesa regolito helado polar (`~5,6 % H₂O`) → agua potable + `H₂`/`O₂` por electrólisis. Alta pureza y única fuente local de hidrógeno; exige minería robótica a `30 K` y enorme potencia de licuefacción (`10–30 kW` por `0,3 kg/h H₂` vs `1,2–4 kW` por `2,2 kg/h LOX`).
2. **Reducción de Ilmenita con H₂ (`FeTiO₃ + H₂ → Fe + TiO₂ + H₂O`, `700–1.000 °C`):** tecnología temprana más simple, rendimiento bajo (`~1–2 %` masa suelo, NASA ROxygen) y dependiente de veta de ilmenita.
3. **Reducción Carbotérmica con Metano (`CH₄` reciclado):** extrae agua → `O₂` desde óxidos de `Fe`/`Si` en tierras altas polares sin depender de vetas de ilmenita.
4. **Electrólisis en Sales Fundidas (`FFC-Cambridge`, baño `CaCl₂`, `~900 °C`):** reduce casi todos los óxidos del regolito entregando **`O₂` puro directo + polvo de aleaciones metálicas** (aluminio/titanio/hierro/silicio) para manufactura local.
5. **Electrólisis de Regolito Fundido (`MOE`, `> 1.500 °C`):** `O₂` y metales puros sin reactivos terrestres, pero con altísimo consumo térmico y desgaste corrosivo de ánodos y crisoles.

### 2. Desglose Tentativo de Futuros Issues (Sprint 16)
- `TECH-303`: Motor estequiométrico y energético `IsruProcessEngine.cs` (5 cadenas + licuefacción + desgaste) acoplado a `LunarBaseCatchUpSim` + tests `xUnit`.
- `US-305`: Minería de hielo PSR (`30 K`) y plantas tempranas de ilmenita/carbotérmica.
- `US-306`: Plantas avanzadas `FFC-Cambridge` (`900 °C`) y `MOE` (`> 1.500 °C`) con gestión de potencia FSP/mantenimiento de ánodos.

##### Plan de Implementación
1. Descongelar solo tras `QA-014` y refinar en 3–4 issues `<= 13 SP` bajo DoR.
2. Implementar `IsruProcessEngine.cs` en `SimCore` v2.0 con balances estequiométricos, consumos eléctricos exactos (`kW` por `kg/h` de O₂/H₂) y desgaste de ánodos MOE, verificado con tests `xUnit`.
3. Integrar las 5 plantas en `LunarBaseCatchUpSim` (prioridad *load shedding* Nivel 4) y modelar los módulos industriales `.glb` + mapas de concentración mineral/hielo.
4. Auditar balances químicos y energéticos bajo *Time Warp* en `QA-015`.

##### Alcance
- **Qué entra (In Scope):**
  - Las 5 cadenas ISRU completas: hielo PSR, ilmenita, carbotérmica, FFC-Cambridge y MOE.
  - Consumos eléctricos reales (incluyendo licuefacción diferencial `LOX 90 K` vs `LH₂ 20,4 K`) y mantenimiento de consumibles/ánodos.
  - Integración completa en `LunarBaseCatchUpSim`.
- **Qué queda fuera (Out of Scope):**
  - Manufactura aditiva completa de cohetes enteros en la Luna (el foco de Cap. 2 es agua, O₂, propelentes, blindaje y repuestos/metales).

##### Entregables
- Issues refinados de Sprint 16 bajo DoR
- `IsruProcessEngine.cs` (`SimCore` v2.0), tests `xUnit` y módulos industriales ISRU `.glb` + UI

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Plantas ISRU que producen propelente 'gratis' rompiendo la demanda energética de `EPIC-007`. | Fijar consumos reales documentados (`10–30 kW` por `0,3 kg/h H₂` licuado) obligando a escalar primero los reactores FSP `40 kW` y torres polares. |
| Cuello de botella de *micro-gestión* manual si el jugador debe transportar manualmente cada lote pequeño de regolito desde el cráter PSR hasta la planta. | Permitir rutas logísticas automatizadas de rovers mineros procesadas analíticamente dentro de `LunarBaseCatchUpSim` una vez demostrada la ruta manual. |

##### Criterios de Aceptación
- [ ] Refinada en issues `<= 13 SP` bajo DoR solo tras aprobar `GATE-03` y `QA-014`.
- [ ] Cada una de las 5 cadenas ISRU cumple balances estequiométricos y consumos energéticos coherentes con el documento base verificados en `xUnit`.
- [ ] Licuar `H₂` (`20,4 K`) exige potencia mucho mayor que `LOX` (`90 K`), acoplado al *load shedding* de `LunarBaseCatchUpSim`.
- [ ] Validado end-to-end bajo *Time Warp* en `QA-015`.

##### Verificación QA
Tests `xUnit` estequiométricos/energéticos y pruebas integradas de las 5 cadenas bajo *Time Warp* en `QA-015`.

##### Referencias
- `Simulador Espacial Realista en Godot.md (Sección 'Cadenas industriales ISRU — tabla completa')`
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 4: Fase 5 Cap. 2)`

---

<a id="epic-013"></a>
#### [EPIC-013] Épica: Puerto Espacial Lunar autosuficiente (licuefacción, repostaje local y cierre logístico Tierra-Luna)

| Campo | Valor |
| :--- | :--- |
| **ID** | `EPIC-013` |
| **Tipo** | Epic |
| **Épica** | EP-07 — Industria Lunar ISRU, Rovers y Puerto Espacial Autosuficiente |
| **Feature** | FEAT-20 — Cadenas Industriales ISRU y Puerto Espacial Lunar Autosuficiente (Cap. 2) |
| **Milestone / Sprint** | `M5` / Sprint 16 |
| **Prioridad / Estado** | `P3` / `Backlog` |
| **Estimación / SP** | `360 h` / `21 SP` |
| **Dependencias** | `EPIC-011`, `EPIC-012` |
| **Labels** | `P3-bajo`, `tipo:epic`, `cap-2-fase-5`, `area:base-lunar-isru`, `area:orbital` |

##### Contexto de Negocio y Técnico
`EPIC-013` cierra la visión estratégica completa del proyecto Explorador Espacial: transformar la base polar en un **Puerto Espacial Lunar Autosuficiente** donde aterrizadores reutilizables descienden en pistas sinterizadas, repostan `LOX`/`LH₂` producidos y licuados in situ (`EPIC-012`), y vuelven a órbita lunar sin depender de lanzar `167 t` desde la Tierra por cada tonelada entregada (`M5` / `FEAT-20`).

##### Especificación Detallada
**[ÉPICA CONGELADA HASTA APROBAR `GATE-03` y `QA-014`]** Alcance técnico del **Puerto Espacial Lunar Autosuficiente**.

### 1. Bucle Logístico Cerrado Tierra–Luna
- **Granja Criogénica Superficial:** tanques de almacenamiento de `LOX` (`90 K`) y `LH₂` (`20,4 K`) con criorefrigeración activa (`EPIC-003`/`EPIC-007`) conectados a las salidas de `IsruProcessEngine` (`EPIC-012`).
- **Infraestructura de Pista y Repostaje:** pistas sinterizadas antipolvo (`EPIC-011`) con balizas de guiado de aterrizaje en `Navball3D` y acopladores/mangueras de transferencia criogénica hacia aterrizadores reutilizables posados en `SurfaceState`.
- **Panel de Cierre Logístico y Economía Interplanetaria:** compara en vivo el ratio real `toneladas lanzadas desde Tierra / tonelada útil lunar` (evidenciando el colapso desde **`167 t/t`** del Ascenso Directo hasta una fracción mínima gracias al repostaje ISRU) y celebra la autosuficiencia lunar.

### 2. Desglose Tentativo de Futuros Issues (Sprint 16)
- `TECH-304`: Red de transferencia criogénica superficial y métricas logísticas `t_Earth / t_Lunar` en `SimCore` v2.0.
- `US-307`: Aterrizar un módulo reutilizable guiado por baliza en pista sinterizada y repostar `LOX`/`LH₂` locales.
- `US-308`: Completar el ciclo logístico LLO ↔ Puerto Espacial Lunar y visualizar el ahorro económico de ruptura de `167 t/t`.

##### Plan de Implementación
1. Descongelar solo tras `QA-014` y refinar en 3 issues `<= 13 SP` bajo DoR.
2. Implementar transferencia criogénica granja ISRU ↔ aterrizador y contabilidad logística `t_Earth / t_Lunar` en `SimCore` v2.0.
3. Añadir balizas de guiado sobre pistas sinterizadas, mangueras/torres de repostaje `.glb` y panel de cierre económico/logístico.
4. Ejecutar el ciclo completo minería PSR → electrólisis → licuefacción → repostaje → despegue a LLO dentro de `QA-015`.

##### Alcance
- **Qué entra (In Scope):**
  - Almacenamiento criogénico superficial con criorefrigeración acoplado a plantas ISRU.
  - Balizas de aproximación en pistas sinterizadas y transferencia de `LOX`/`LH₂` a aterrizadores reutilizables.
  - Panel económico de cierre logístico demostrando la ruptura de `167 t/t`.
- **Qué queda fuera (Out of Scope):**
  - Expansión a Marte o asteroides (posible Capítulo 3 futuro fuera de este roadmap).

##### Entregables
- Issues refinados de Sprint 16 bajo DoR
- `LunarSpaceportRefuelService.cs` (`SimCore` v2.0), assets de granja criogénica/baliza `.glb` y panel logístico

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Conectar mangueras con `Joint3D` físicos en Jolt que introduzcan inestabilidad entre la pista y el aterrizador. | Usar conexión lógica por proximidad en zona de pista (`Grounded_Clamped`) con manguera visual puramente cinemática/bezier (`ADR-002`), cero joints dinámicos destructivos. |
| Que el aterrizador reutilizable sufra desbalance severo de CoM durante el llenado asimétrico de tanques `LOX`/`LH₂` en pista. | Mantener el aterrizador en `Grounded_Clamped` durante todo el repostaje criogénico (`ADR-002`) y recalcular `RocketMassSteiner` atómicamente antes de liberar los *Ground Clamps*. |

##### Criterios de Aceptación
- [ ] Refinada en issues `<= 13 SP` bajo DoR solo tras aprobar `GATE-03` y `QA-014`.
- [ ] Un aterrizador lunar reutilizable guiado por baliza aluniza en pista sinterizada sin daño de polvo, reposta `LOX`/`LH₂` producidos in situ y despega de regreso a LLO.
- [ ] El panel económico cuantifica y muestra la reducción masiva del ratio `t_Tierra / t_Luna` frente al umbral inicial de `167 t/t`.
- [ ] Ciclo completo de Puerto Espacial Lunar verificado E2E en `QA-015`.

##### Verificación QA
Prueba E2E de minería PSR → licuefacción → repostaje en pista → despegue lunar y *soak test* de 60 min en `QA-015`.

##### Referencias
- `Simulador Espacial Realista en Godot.md (Secciones 'Cadenas industriales ISRU' y 'Hoja de ruta hito 5')`
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 4: Fase 5 Cap. 2)`

---

<a id="qa-015"></a>
#### [QA-015] QA Milestone M5: Pruebas integrales de rovers, polvo, construcción local, ISRU y ciclo de Puerto Espacial

| Campo | Valor |
| :--- | :--- |
| **ID** | `QA-015` |
| **Tipo** | QA Task |
| **Épica** | EP-07 — Industria Lunar ISRU, Rovers y Puerto Espacial Autosuficiente |
| **Feature** | FEAT-20 — Cadenas Industriales ISRU y Puerto Espacial Lunar Autosuficiente (Cap. 2) |
| **Milestone / Sprint** | `M5` / Sprint 16 |
| **Prioridad / Estado** | `P1` / `Backlog` |
| **Estimación / SP** | `120 h` / `13 SP` |
| **Dependencias** | `EPIC-013` |
| **Labels** | `P1-alto`, `tipo:qa`, `cap-2-fase-5`, `area:qa`, `area:base-lunar-isru` |

##### Contexto de Negocio y Técnico
`QA-015` es la auditoría final del Capítulo 2 (**Milestone `M5`** / Visión Completa del Simulador). Debe garantizar que una base industrial completa —rovers en PSR `30 K`, terreno deformado/sinterizado, 5 cadenas ISRU, hábitats cubiertos con `2 m` de regolito, reactor FSP `40 kW`, ECLSS BVAD y aterrizadores repostando— opere en armonía, sin fugas de memoria y dentro del presupuesto real de la RTX 3050 (`<= 4,8 GB` VRAM, `>= 60 FPS`).

##### Especificación Detallada
Ejecutar el plan formal de QA de cierre del Milestone **`M5`** y del Capítulo 2 completo (`EPIC-010`..`EPIC-013`).

### Matriz de Casos de Prueba (`QA-015`)
| ID | Área | Escenario / Entrada | Herramienta | Umbral / Resultado Esperado |
| :--- | :--- | :--- | :--- | :--- |
| **TC-01** | Rovers + PSR 30 K | Conducir rover del borde de Shackleton al interior PSR (`30 K`), cargar hielo y regresar | Godot 4.7.2 + Jolt | `0` caídas a través del terreno, `0` vuelcos por bordes internos, térmica `30 K` realista |
| **TC-02** | Construcción Sin Vóxeles | Excavar, cubrir hábitat a `2 m` (`HeightDeltaPatch`), sinterizar pista y construir bóveda `Lunamer` + `F5`/`F9` | Godot + *Visible Collision Shapes* | `|CPU - colisión| < 0,15 m`, `0` daño por pluma en pista, dosis GCR reducida exactamente |
| **TC-03** | 5 Cadenas ISRU | Ejecutar extracción PSR, ilmenita, carbotérmica, FFC-Cambridge y MOE bajo *Time Warp* | `SimCore.Tests` + Catch-Up | 5/5 balances estequiométricos y eléctricos exactos, desgaste MOE activo |
| **TC-04** | Ciclo Puerto Espacial E2E | Minería PSR → electrólisis → licuefacción → aterrizaje en pista → repostaje `LOX`/`LH₂` → ascenso a LLO | Godot 4.7.2 | Ciclo completo E2E limpio sin cheats, ruptura de `167 t/t` reflejada en economía |
| **TC-05** | Soak Test 60 Min + VRAM | Sesión continua de 60 min en base industrial completa + aterrizajes/despegues + rovers | RenderDoc + VS 2026 + PerfMon | **VRAM `<= 4,8 GB`**, RAM `<= 5,0 GB`, **`>= 60 FPS`**, `0` pausas GC Gen2, `0` fugas |

### Plantilla de Evidencia (`docs/qa/QA-015_cap2_final_report.md`)
- Commit hash final de Capítulo 2, tabla `TC-01`..`TC-05`, serie temporal de 60 min, captura RenderDoc de base completa y firma de cierre con `0` bugs `P0`/`P1`.

##### Plan de Implementación
1. Descongelar y detallar casos exactos al refinarse Sprints 15–16.
2. Correr toda la suite `dotnet test -c Release` verificando regresión total de Cap. 1 + Cap. 2 (`TC-03` unitario incluido).
3. Ejecutar el recorrido de rover Shackleton ↔ PSR (`TC-01`), la construcción/sinterización (`TC-02`) y el ciclo E2E completo de Puerto Espacial (`TC-04`).
4. Ejecutar el *soak test* de 60 minutos sobre la base industrial completa midiendo VRAM, RAM, FPS y GC (`TC-05`), cerrar defectos `P0`/`P1` y publicar `docs/qa/QA-015_cap2_final_report.md`.

##### Alcance
- **Qué entra (In Scope):**
  - Auditoría final del Milestone `M5` y de la integración completa Cap. 1 + Cap. 2 (`TC-01`..`TC-05`).
  - Soak test de 60 min y verificación del techo de hardware RTX 3050 / 16 GB RAM.
- **Qué queda fuera (Out of Scope):**
  - Expansiones futuras más allá de la Luna (Marte / asteroides).

##### Entregables
- `docs/qa/QA-015_cap2_final_report.md` con evidencias `TC-01`..`TC-05`, capturas RenderDoc y serie temporal 60 min

##### Riesgos y Mitigaciones
| Riesgo | Mitigación Técnica |
| :--- | :--- |
| Acumulación de draw calls y VRAM cuando conviven simultáneamente hábitats, torres, FSP, 5 plantas ISRU, rovers y aterrizador en la misma escena polar. | Validar agresivamente en `TC-05` con RenderDoc e instancing/KTX2/BC7 manteniendo la escena completa `<= 4,8 GB` VRAM y `>= 60 FPS`. |
| Degradación progresiva de framerate al acumular decenas de módulos construidos, pistas y plantas ISRU en un mismo radio de `2 km`. | Medir en `TC-05` una base industrial completa representativa (hábitats + FSP + torres + 5 plantas ISRU + granja criogénica + 2 rovers + aterrizador) exigiendo `>= 60 FPS` y `<= 4,8 GB` VRAM durante los 60 min. |

##### Criterios de Aceptación
- [ ] Rovers completan el trayecto borde de Shackleton ↔ cráter PSR (`30 K`) con `0` traspasos de terreno ni vuelcos por bordes internos de Jolt.
- [ ] Construcción sin vóxeles (`HeightDeltaPatch`, cobertura `2 m`, pistas sinterizadas antipolvo y bóvedas `Lunamer`) y las 5 cadenas ISRU aprueban al 100 %.
- [ ] El ciclo completo E2E `minería PSR → electrólisis → licuefacción → repostaje en pista → despegue a LLO` se ejecuta sin cheats ni errores de consola.
- [ ] Soak test de 60 min con base industrial completa cumple VRAM `<= 4,8 GB`, RAM `<= 5,0 GB`, `>= 60 FPS` y `0` pausas GC Gen2; `docs/qa/QA-015_cap2_final_report.md` cierra con `0` bugs `P0`/`P1`.

##### Verificación QA
Auto-verificado mediante acta final `docs/qa/QA-015_cap2_final_report.md`, `dotnet test`, RenderDoc y *soak test* de 60 min.

##### Referencias
- `docs/backlog/DOR_Y_DOD.md (Sección 5: Estrategia de QA)`
- `INFORME_VIABILIDAD_Y_ROADMAP.md (Sección 4: Visión Completa Cap. 1 + Cap. 2)`

---
