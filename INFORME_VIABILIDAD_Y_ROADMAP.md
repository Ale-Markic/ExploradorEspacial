# Informe de Viabilidad, Arquitectura, Roadmap y Requisitos de Entorno — Proyecto Explorador Espacial

> [!IMPORTANT]
> Este informe es el resultado de una **triple verificación rigurosa** sobre [Simulador Espacial Realista en Godot.md](./Simulador%20Espacial%20Realista%20en%20Godot.md) (619 líneas, 199 citas, 7 diagramas técnicos):
> 1. **Análisis principal + verificación matemática independiente** en Python de las ecuaciones aeroespaciales + **auditoría real del hardware y software de tu PC** (diciembre 2026).
> 2. **Primera revisión adversarial** (subagente tier `pro`) sobre arquitectura física, colisiones esféricas y alcance.
> 3. **Auditoría final independiente con Gemini 4 Carbon (High)** (`carbon-reviewer`), que detectó la grieta crítica de **leyes de escalado 1:5** (Tsiolkovski + Sutton-Graves + atmósfera), singularidades orbitales/aerodinámicas, sobre-ingenierías en Fase 1 y un bug factual en extensiones de VS Code. Todas sus correcciones están integradas en este documento, y su veredicto completo figura en la **Sección 6**.

---

## 1. Resumen Ejecutivo y Veredicto Consolidado de Viabilidad

| Dimensión | Veredicto | Nota Consolidada (Carbon-High) | Diagnóstico sin humo |
| :--- | :--- | :---: | :--- |
| **Viabilidad técnica en Godot 4.7.2 (.NET)** | **ALTA (con fricción real)** | **7,0 / 10** | Viable sin recompilar el motor y mejor calce para tus **16 GB de RAM** que Unity 6, pero exige resolver *Krakensbane*, colisiones `ConcavePolygonShape3D` amortizadas, leyes de escalado 1:5, Variables Universales y gestión estricta de **6 GB de VRAM**. |
| **Alcance del documento original (10–12 meses, solo dev)** | **INVIABLE** | **0,5 / 10** | Comprime **3 videojuegos completos** (*Juno: New Origins* + *Realism Overhaul* + *Stationeers*) en 12 meses. Intentarlo solo garantiza abandono antes del mes 5. |
| **Estrategia "Dos Productos / Capítulo 1 primero"** | **ALTA (recortando bien Fase 1–2)** | **8,5 / 10 (estrategia)** | Completamente viable si declarás al **Capítulo 1 (Vuelo Tierra–Luna–Tierra por Ascenso Directo + VAB acotado + Materiales Core)** como tu **Producto 1.0 completo** (~1.000–1.250 h recortado; ~1.350–1.900 h sin recortar) y te prohibís tocar Base Lunar / ECLSS / ISRU hasta cerrarlo y testearlo con terceros. |

### Referentes reales de la industria (baño de realidad)

| Referente real | Alcance respecto a tu documento | Equipo y tiempo real | Qué NO incluyó en su 1.0 |
| :--- | :--- | :--- | :--- |
| **Kerbal Space Program 1** | Cohetes modulares + VAB + *Patched Conics* + planetas (1:10,6) | 1 dev (6 meses para v0.7.3 sin Luna ni mapa) → 8–15 devs durante **4 años** hasta 1.0 | Sin metalurgia criogénica, sin *boil-off*, sin Summerfield, sin bases lunares ni ECLSS/ISRU |
| **Juno: New Origins (SR2)** | Cohetes procedurales + escala 1:5 + `RigidBody` compuesto único | Estudio veterano (Jundroo, autores de SimplePlanes/SR1): **~5 años** (2018–2023) | Sin árbol de materiales, sin ECLSS, sin base lunar industrial |
| **KSP 2** | Cohetes + colonias + progresión avanzada (el más parecido a tu doc) | Estudio de **40–60 personas** con presupuesto multimillonario | **Cancelado / colapsado** bajo deuda técnica de físicas, *time warp* y exceso de alcance |
| **Stationeers / Surviving Mars** | Solo la mitad de colonia: energía, térmico, radiación, ECLSS, ISRU | Estudios dedicados únicamente a ese género: **3–5+ años** | Sin cohetería ni mecánica orbital |

> [!WARNING]
> **Conclusión central:** El riesgo mortal del proyecto no es Godot ni las ecuaciones —es la combinación de **alcance desbordado**, **fatiga de meses de "fontanería invisible"** (UI, *MapView*, VAB, guardado, arte 3D) y **calibración rota entre escala 1:5 y física real 1:1**.

---

## 2. Auditoría Técnica Profunda: Qué Sirve y Qué Debés Corregir

### 2.1 Base aeroespacial verificada matemáticamente (sólida y reutilizable)
Todas las cifras físicas del documento original ([Simulador Espacial Realista en Godot.md](./Simulador%20Espacial%20Realista%20en%20Godot.md)) fueron verificadas con script independiente en Python y son **precisas**:
- **ULP `float32`:** `61 µm` a 1 km; `7,81 mm` a 65.536 m; `0,50 m` a 6.371 km; **`32,0 m`** a 384.400 km.
- **Tsiolkovski 1:1 ($I_{sp}=320\text{ s}$, $\varepsilon=0{,}08$, $9.400\text{ m/s}$):** 1 etapa $MR=19{,}99 > 12{,}50$ (SSTO imposible); 2 etapas = `2,44 %`; 3 etapas = `3,08 %`; 4 etapas = `3,33 %`; ida lunar $15.300\text{ m/s}$ ≈ `0,60 %` (`167 t/t`).
- **Centro de Masa (cohete 146 t):** `8,74 m` lleno → `15,58 m` vacío (`+6,84 m`), caída de inercia de cabeceo ~63–70 %.
- **Tierra–Luna 1:1:** SOI lunar = `66.194 km`, LEO (200 km) = `7.788,5 m/s`, TLI ideal = `3.133,1 m/s`, $v_\infty \approx 831{,}6\text{ m/s}$, LLO = `1.633,8 m/s`, captura LOI = `821,9 m/s`.
- **Sutton-Graves 1:1 ($k=1{,}7415\times 10^{-4}$):** Caso NASA = `13,64 W/cm²`; retorno Apollo ($10{,}5\text{ km/s}$, $R_n=4{,}69\text{ m}$) = `161,2 W/cm²` convectivos (~350 W/cm² con radiación).
- **Ingeniería lunar:** Noche ecuatorial ~350 h (`13,44 MWh` a 40 kW), Shackleton a 2 m = `66 h` oscuridad máx., radiación GCR = `1.369 µSv/día`, reciclado agua ISS = `98 %` con BPA.

---

### 2.2 Las 9 grietas técnicas críticas detectadas (y sus soluciones exactas)

#### 1. LA GRIETA MAYOR — Escala 1:5 sin Leyes de Escalado Físico rompe todo el juego *(hallazgo clave de Carbon-High)*
Si ponés planetas a escala **1:5** ($R_T = 1.274\text{ km}$, $g_0 = 9{,}81\text{ m/s}^2$, $v_{\text{LEO}} = 3.406\text{ m/s}$) manteniendo intactos los $I_{sp}$, las fracciones secas $\varepsilon$, Sutton-Graves y la altura atmosférica reales:
- **Colapso de Tsiolkovski:** Subir a LEO en 1:5 solo pide `~4.500–4.700 m/s` (y llegar a la Luna `~7.300 m/s`). Con Kerolox ($300\text{ s}$), $MR = e^{4600/2943} = 4{,}77$, permitiendo hacer un **SSTO de una sola etapa con tanques pesados de acero 301 ($\varepsilon = 0{,}12 \implies MR_{\max}=8{,}33$)**. Al-Li 2195, Hydrolox y las 3–4 etapas dejan de tener sentido.
- **Colapso de Sutton-Graves ($\dot{q} \propto v^3$):** Al reducir velocidades por $1/\sqrt{5}$, el flujo térmico cae por $5^{-1{,}5} = \mathbf{0{,}0894}$ (**menos del 9 % del calor real**). El retorno lunar baja de `161,2 W/cm²` a unos tibios **`16,6 W/cm²`**, volviendo inútiles a **Avcoat y PICA-X**.
- **Atmósfera burbuja:** Dejar `85–100 km` de atmósfera sobre un planeta de `1.274 km` ocupa el `7,8 %` del radio y distorsiona el giro gravitatorio.
- **Solución obligatoria en `SimRulesConfig` (para escala $1:S$):**
  1. Penalizar la fracción estructural seca $\varepsilon$ por **`2,2×–2,5×`** (estilo KSP) y/o escalar $I_{sp}$ (`~0,65×`), validándolo con un test `xUnit` que garantice que el SSTO siga siendo imposible en 1:5 y que llegar/volver de la Luna exija 3–4 etapas + Al-Li 2195.
  2. Multiplicar el flujo térmico de Sutton-Graves por **$S^{1{,}5}$ (`11,18×` en 1:5)** (equivalente a evaluar con $v_{\text{eq}} = v\sqrt{S}$) para que el retorno lunar vuelva a exigir Avcoat/PICA-X.
  3. Comprimir la altitud geopotencial atmosférica por **`0,75×–0,80×`** (tope ~65–75 km, estilo Droo en *Juno*).

#### 2. Contradicción `godot_voxel` + C# y falla geométrica de `HeightMapShape3D` + BVH stutter en Jolt
- **Problema:** `godot_voxel` con C# te ata a builds custom del motor (`module_mono_enabled=yes`) o GDExtension sin bindings tipados + choque con rebases del origen flotante. Además, `HeightMapShape3D` es una grilla plana XZ con desplazamiento en `+Y`: sobre un *Cube-Sphere* cizalla 35–45° en las esquinas. Por otro lado, asignar `ConcavePolygonShape3D.Data` en Jolt construye sincrónicamente un árbol **BVH**, provocando tirones de 20–80 ms si subdividís varios chunks en un mismo frame de descenso.
- **Solución:** Cero `godot_voxel` y cero `HeightMapShape3D`. Usá *Cube-Sphere Quadtree* con **`ConcavePolygonShape3D` generado solo para las 4–9 hojas debajo de la nave cuando `AGL < 3 km`** (mallas de `32×32` o `64×64` quads máximo), construyendo el array de triángulos en `ThreadPool`, amortizando **máximo 1 alta de shape por frame físico**, y **jamás metiendo *skirts* visuales anti-grietas dentro del colisionador** (crean paredes verticales invisibles).

#### 3. Singularidad kepleriana, error de Yoshida-4 y *tunneling* de SOI a 100.000×
- **Problema:** Yoshida-4 pierde su propiedad simpléctica con empuje $m(t)$ y arrastre $\propto -v^2\hat{\mathbf{v}}$. Además, la ecuación elíptica $M = E - e\sin E$ **explota (`NaN`) en hipérbolas ($e > 1$, obligatorias al entrar a la SOI lunar) y parábolas ($e \approx 1$)**. Y a 100.000× de *time warp*, un paso ingenuo atraviesa la SOI móvil de la Luna sin detectarla.
- **Solución:**
  - *On-Rails*: **Propagador por Variables Universales (funciones de Stumpff)** o ramas explícitas Elíptica + Hiperbólica ($M_h = e\sinh H - H$), más **detector numérico adaptativo de cruce de SOI** (subdivisión + bisección/Brent).
  - Tiempo real (`_physics_process`): **RK4 paso fijo** (con substeps en reentrada).
  - Solver predictivo asíncrono de nodos de maniobra: **RK45 adaptativo** (con `CancellationToken` atado a `_ExitTree()` para no romper la recarga de `AssemblyLoadContext` en Godot 4).
  - Yoshida-4: solo si en el futuro pasás a N-cuerpos puro.

#### 4. Solo 2 modos físicos (`Jolt Local + Krakensbane` ↔ `On-Rails`) + trampas ocultas de Jolt
- **Problema:** Apagar Jolt en órbita rompe *docking*, colisión de etapas/cofias y EVA; pero mutar `mass`/`center_of_mass`/`inertia` cada frame en Jolt degrada rendimiento, y hacerlo en escalones bruscos de 2–3 % mete dientes de sierra de ~20 cm al PID de TVC. Además, **el límite por defecto de Jolt (`physics/jolt_physics_3d/limits/max_linear_velocity = 500 m/s`) frena mágicamente a las etapas descartadas** en vuelo supersónico dentro de tu burbuja física, haciéndolas perseguirte.
- **Solución:**
  1. Mantener **exactamente 2 modos**: `Jolt Local + Krakensbane` (marco de velocidad flotante: la nave activa ronda `0 m/s` locales) ↔ `On-Rails` ($\ge 5\times$ o fuera de burbuja).
  2. Subir `max_linear_velocity` de Jolt a **`2.500–5.000 m/s`** en *Project Settings* y pasar etapas descartadas a *On-Rails* apenas superen `2 km` o `400 m/s` relativos.
  3. En Fase 0, **testear primero en Jolt cómo reubica su pivote interno** al cambiar `center_of_mass` antes de sumar manualmente $\Delta\mathbf{v} = \boldsymbol{\omega} \times \Delta\mathbf{r}_{\text{CoM}}$ (para no duplicar el impulso), evitar reconstruir `OffsetCenterOfMassShape` estando apoyado sobre patas, y alimentar el término derivativo del PID de TVC con la **velocidad angular medida ($\boldsymbol{\omega}$)** y nunca con la derivada del error.
  4. Nota: `RigidBody3D.Inertia` es solo diagonal (`Vector3`), suficiente para cohetes simétricos de Cap. 1; para estaciones asimétricas en Cap. 2 requerirá diagonalizar el tensor $3\times 3$ en `SimCore`.

#### 5. Barrowman se rompe en reentrada ($\alpha \approx 180^\circ$) y falta oclusión de cofias
- **Problema:** Barrowman solo es válido para cohetes axialmente simétricos nariz adelante ($\alpha < 10^\circ\text{–}15^\circ$). Una cápsula lunar reentra **de espaldas con el escudo adelante ($\alpha \approx 160^\circ\text{–}180^\circ$)**. Además, sin oclusión aerodinámica/térmica, los componentes dentro de cofias o detrás del escudo térmico sufren arrastre y calor absurdos.
- **Solución:** Interpolar Barrowman hacia un modelo de ***crossflow* 360° + presión hipersónica newtoniana ($\sin^2\theta$)** para estabilidad pasiva escudo-adelante, e implementar **oclusión por cofia y cono de choque del escudo térmico**.

#### 6. NASA LRO LOLA DEM en escala 1:5 + *Horizon-Map* de 8 acimuts (sin QGIS)
- **Problema:** Comprimir un DEM 1:1 solo horizontalmente 5× convierte cráteres de 25° en muros de **66,8°**. Además, en el polo sur lunar el Sol da la vuelta entera (360° de acimut a $\pm 1{,}54^\circ$): los *Cascade Shadow Maps* solo cubren ~500–1.500 m, dejando cráteres PSR de 30 K iluminados en gris claro. Y hornear un mapa a 5 m/px sobre 100×100 km revienta los 6 GB de VRAM.
- **Solución:**
  - Escalar LOLA **proporcionalmente en X/Y/Z** (conservando pendientes; registrar en balance que una torre de 2 m equivale geométricamente a 10 m en 1:1).
  - Reemplazar **QGIS (3+ GB)** por un script reproducible en **Python 3.12 (`rasterio`, `pyproj`, `numpy`, `scipy`, ~150 MB)** en `tools/` que reproyecta el DEM Estereográfico Polar, escala 1:5 y **hornea vectorizado 2 texturas `RGBA8` de 8 acimuts (Horizon-Map) a 20–25 m/px (~16–32 MB BC7)** para *Horizon-Map Self-Shadowing* en el shader lunar (con `0,53°` de disco solar para penumbra).
  - **Secuencia:** No bloquees la Fase 1A esperando LOLA — primero alunizá en una **Luna procedural** (`Fase 1A`) y enchufá el parche polar LOLA + Horizon-Map en `Fase 1B`.

#### 7. Evitar sobre-ingeniería prematura: Pool de `Node3D` y Viewport Único con Reverse-Z primero
- **Planeta (`Node3D` vs `RenderingServer`):** Un *Cube-Sphere* bien podado tiene apenas **~200–350 chunks activos**. Tirarte a RIDs crudos de `RenderingServer` en Fase 1 te deja sin *Debug → Visible Collision Shapes* ni inspector de escena. Usá un **pool reciclable de ~300 `MeshInstance3D`/`StaticBody3D`** en Fase 1; pasá a `RenderingServer` solo si el profiler lo demuestra.
- **Renderizado espacial (Viewport Único vs Dual-Viewport en RTX 3050 6 GB):** Dos `World3D` separados con `transparent_bg = true` duplican buffers Forward+, degradan *Bloom/Tonemap* en plumas semitransparentes y dejan la panza del cohete en negro absoluto (sin *Earthshine*). **Probá primero un prototipo de 4 horas con un ÚNICO Viewport Forward+ + Reverse-Z**, ubicando la Tierra/Luna escaladas en `10–50 km` relativos a la cámara detrás de la escena local. Solo pasá a Dual-Viewport si realmente necesitás mayor rango, alimentando un *Sky shader* hemisférico para *Earthshine*.

#### 8. 100 % C# (.NET) con disciplina de memoria + Persistencia separada (`OrbitalState` vs `SurfaceState`)
- **100 % C#:** Evita la frontera C# ↔ GDScript en VAB/Navball/MapView (sin boxing `Variant` ni duplicación de tipos). Recordá que la frontera C# → C++ nativo de Godot sigue copiando arrays (`PackedVector3Array`), y que el profiler de Godot no ve el *heap* de .NET: perfilá memoria GC con **Visual Studio 2026 Diagnostic Tools** o `dotnet-trace`.
- **Persistencia JSON v1 desde Fase 0:** Una nave posada en un astro rotante **jamás se guarda como vector orbital `(r, v)`** (deriva o se entierra al cambiar LOD). Separá desde el día 1 `OrbitalState` de `SurfaceState (bodyId, lat, lon, altAboveTerrain, localRotation)`.
- **Limpieza de `SimCore` v1.0:** **Borrá `LunarBaseCatchUpSim` de `SimCore` v1.0** (es Capítulo 2). Para el *boil-off* y baterías del Capítulo 1 durante *Time Warp*, cuando `dt > periodo_orbital / 10` usá la **fracción geométrica analítica de cono de sombra por órbita** (evitando *aliasing* de eclipses con pasos de 15 min).

#### 9. Decisión de diseño clave en Capítulo 1: Ascenso Directo + Economía de Plataforma
- Posponer **Docking** y **EVA** a la Fase 3 (inicio del Capítulo 2) implica que **todas las misiones lunares del Capítulo 1 serán de Ascenso Directo**. En escala 1:5 calibrada, eso exige cohetes de 3–4 etapas con Al-Li 2195 + Hydrolox, y convierte a **Docking en Fase 3** en un hito tecnológico real cuando necesites bajar hábitats de 15 toneladas.
- Agregar desde Fase 2 una **regla económica / límite de masa en plataforma** para que el jugador no resuelva todo apilando 5.000 t de boosters sólidos baratos.

---

## 3. Arquitectura Técnica Definitiva (Godot 4.7.2 .NET — 100 % C#)

```mermaid
flowchart TB
    subgraph SimCore["SimCore v1.0 (C# Puro net8.0 — Sin dependencias de Godot)"]
        direction LR
        Orb["OrbitalEngine64\n(Variables Universales + Detector SOI Brent\n+ RK4 paso fijo + RK45 maniobras async)"]
        Aero["AeroPropEngine\n(Atm 1976 escalada + De Laval/Summerfield\n+ Barrowman 360/Newton + Oclusion + Sutton-Graves S^1.5)"]
        Mat["CraftAndMaterials\n(Grafo de piezas + Steiner + Escala eps 1:5\n+ Propelentes + Boil-off analitico + Economia)"]
    end

    subgraph Tests["SimCore.Tests (xUnit — < 1 s en CLI)"]
        UT["Tests NASA/Apollo 1:1 +\nTests de Calibracion de Balance 1:5\n(SSTO imposible + TPS lunar obligatorio)"]
    end

    subgraph GodotApp["GodotGame (Godot 4.7.2 .NET — 100% C# net8.0)"]
        FOM["KrakensbaneManager\n(Origen + Velocidad Flotante\n+ Viewport Unico Reverse-Z)"]
        FSM["VesselPhysicsController\n(2 Modos: Jolt Local max_v=5000 <-> On-Rails\n+ Ground Clamps)"]
        Terr["PlanetQuadtreeLOD\n(Pool ~300 MeshInstance3D/StaticBody3D\n+ ConcavePolygonShape3D <3km, 1/frame\n+ LOLA escalado + Horizon-Map 8 acimuts)"]
        Save["PersistenceService\n(JSON v1: OrbitalState vs SurfaceState)"]
        UI["UI e Instrumentacion 100% C#\n(Navball 3D + MapView + VAB 15 Piezas\n+ Alertas de Ingenieria)"]
    end

    SimCore --> Tests
    SimCore <--> GodotApp
```

### Máquina de Estados de Física (2 Modos Únicos)

```mermaid
stateDiagram-v2
    [*] --> JSON_or_VAB: Nave cargada (JSON Fase 0-1 / VAB Fase 2)
    JSON_or_VAB --> JoltLocal: Instanciar en plataforma

    state "Modo 1: Jolt Local + Krakensbane (Burbuja ~2-5 km)" as JoltLocal {
        [*] --> Grounded_Clamped: SurfaceState (lat, lon, Ground Clamps)
        Grounded_Clamped --> ActiveFlight: Despegue / desacople
        ActiveFlight --> Grounded_Clamped: Alunizaje estable (v < 0,2 m/s)
        note right of ActiveFlight
            - Velocidad local nave ~ 0 m/s (Krakensbane)
            - max_linear_velocity Jolt = 2.500-5.000 m/s (staging supersonico)
            - Fuerzas orbitales/aero/empuje calculadas en SimCore 64-bit
            - PID TVC usa omega medida; colisiones de staging/cofias activas
        end note
    }

    JoltLocal --> OnRails: TimeWarp >= 5x (sin empuje)\no restos/naves > 2 km o > 400 m/s rel.
    OnRails --> JoltLocal: TimeWarp = 1x, encendido motor\no aproximacion < 2 km (sync atomico)
```

### Estructura recomendada del repositorio

```text
ExploradorEspacial/
├── ExploradorEspacial.sln
├── src/
│   ├── SimCore/                 # C# puro (<TargetFramework>net8.0</TargetFramework>, CERO Godot)
│   ├── SimCore.Tests/           # xUnit (tests 1:1 NASA + tests de balance 1:5 + SOI sin tunneling)
│   └── GodotGame/               # Godot 4.7.2 .NET (100% C#, <TargetFramework>net8.0</TargetFramework>)
│       ├── Core/                # Krakensbane, VesselPhysicsController, PersistenceService
│       ├── Planet/              # CubeSphereQuadtree (pool ~300 nodos), LOLA + HorizonMap loader
│       ├── FlightUI/            # Navball3D, MapView, ManeuverNodes, TelemetryHUD
│       ├── Vab/                 # PartGraph, Snap/Symmetry, Undo/Redo, Live Δv/TWR/CG/CP
│       ├── Shaders/             # Rayleigh, LunarHorizonTerrain (2x RGBA8), Plumes, Reentry
│       ├── Data/                # JSON: cuerpos, leyes 1:5/1:1, materiales, propelentes, piezas
│       └── Assets/              # Modelos .glb (Git LFS), texturas KTX2/BC7, tiles LOLA 16-bit
├── tools/                       # Scripts Python 3.12 (validación + pipeline LOLA/Horizon-Map)
└── docs/                        # Decisiones de arquitectura (ADR), tablas de balance Δv
```

---

## 4. Roadmap Realista y Estrategia "Dos Productos"

### Estimación de horas endurecida tras la auditoría de Carbon-High

> [!TIP]
> **Realidad de calendario *part-time*:** Sostener 15 h/sem durante 2 años sin vacaciones ni bloqueos casi nunca pasa; planificá sobre un ritmo real neto de **10–12 h efectivas/semana**. Con las simplificaciones de Fase `1A/1B` (pool de `Node3D`, Viewport único Reverse-Z, Luna procedural antes que LOLA), podés mantener el **Producto 1.0 (Capítulo 1)** en **`~1.000–1.500 h`** (o `~1.350–1.900 h` sin recortes). El **Capítulo 2 (Base Lunar + ECLSS + ISRU + Rovers + Docking/EVA)** es un segundo juego completo de **`~3.500–5.500+ h` adicionales** (`4.500–7.000+ h` en total).

| Fase | Alcance exacto | Horas Reales | Part-Time Neto (~11 h/sem) | Full-Time (~35 h/sem) | Equipo 2–3 devs |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **Fase 0** | Entorno + `SimCore` (`net8.0`) + tests `xUnit` (1:1 NASA + **calibración balance 1:5**) + JSON `OrbitalState`/`SurfaceState` + Cohete caja 2 etapas | 100 – 150 h | 2 – 3 meses | 3 – 4,5 semanas | 2 – 3 semanas |
| **Fase 1A** | **Vertical Slice Tierra → Luna Procedural (Naves JSON, sin VAB):** *Cube-Sphere* con pool ~300 `MeshInstance3D`/`StaticBody3D`, `ConcavePolygonShape3D` (`<3 km`, 1/frame), Viewport único Reverse-Z + Rayleigh, Barrowman 360°/Newton + oclusión, Variables Universales + SOI Brent, Navball + MapView + maniobras | 300 – 450 h | 6,5 – 9,5 meses | 2 – 3 meses | 1 – 2 meses |
| **Fase 1B** | **Polo Sur Lunar Real:** Script Python LRO LOLA (escalado X/Y/Z) + *Horizon-Map* 8 acimuts (`2×RGBA8`, 20–25 m/px) + *Self-Shadowing* en shader + *Ground Clamps* | 100 – 150 h | 2 – 3 meses | 3 – 4,5 semanas | 2 – 3 semanas |
| **Fase 2** | **VAB Acotado + Materiales Core + Economía + Pulido 1.0:** VAB 12–15 piezas (simetría, *Undo/Redo*, cofias, CG/CP/Δv/TWR), 3 propelentes, 4 aleaciones, 2 TPS, presupuesto/límite de plataforma, modelos Blender `.glb` + KTX2, plumas/plasma, audio, 3 misiones tutorial | 500 – 750 h | 10,5 – 16 meses | 3,5 – 5 meses | 2 – 3 meses |
| **🏆 PRODUCTO 1.0** | **CAPÍTULO 1 COMPLETO Y PUBLICABLE (Ascenso Directo Tierra–Luna–Tierra)** | **1.000 – 1.500 h** *(hasta 1.900 h sin recortes)* | **~1,8 – 2,6 años** | **~7 – 10,5 meses** | **~4,5 – 7 meses** |
| **Fases 3–5 (Cap. 2)** | *Docking/Rendezvous* + EVA + 5 propelentes/5 ciclos + Banco de ensayos + Base Lunar (*Catch-Up* + *load shedding*, hábitats, torres solares, reactor 40 kW, GCR/SPE, ECLSS BVAD) + Rovers/terramecánica + ISRU (PSR/ilmenita/FFC/MOE) + Puerto Espacial | 3.500 – 5.500+ h | 6+ años solo | ~2 – 3 años | ~1 – 1,8 años |
| **TOTAL** | **VISIÓN COMPLETA DEL DOCUMENTO (Cap. 1 + Cap. 2)** | **4.500 – 7.000+ h** | *(No recomendado solo de un tirón)* | **~2,6 – 4 años** | **~1,5 – 2,5 años** |

```mermaid
flowchart LR
    F0["Fase 0\nSimCore net8.0 +\nBalance 1:5 + Save JSON\n(100-150 h)"] --> G1{"Go/No-Go #1\nTests 1:1 y 1:5 OK\n+ Krakensbane 0 jitter"}
    G1 --> F1A["Fase 1A\nVuelo Tierra-Luna\nProcedural con JSON\n(300-450 h)"]
    F1A --> G2{"Go/No-Go #2\n¿Volar, orbitar y\nalunizar engancha?"}
    G2 --> F1B["Fase 1B\nParche LOLA 1:5 +\nHorizon-Map Python\n(100-150 h)"]
    F1B --> F2["Fase 2\nVAB 15 Piezas +\nMateriales + Economía\n+ Arte/Audio/Tutorial\n(500-750 h)"]
    F2 --> P1(["PRODUCTO 1.0\nCAPITULO 1 COMPLETO\n(Demo / Early Access)"])
    P1 --> G3{"Decisión Estratégica\n¿Validado por jugadores\npara abrir Capítulo 2?"}
    G3 --> CAP2["CAPITULO 2 (Fases 3-5)\nDocking/EVA + Base Lunar\nECLSS + Rovers + ISRU\n(3.500-5.500+ h)"]
```

---

## 5. Auditoría de Tu Dispositivo y Guía Exacta de Instalación

### 5.1 Diagnóstico real de tu PC actual (diciembre 2026)

| Componente | Detectado en tu PC | Estado | Recomendación concreta |
| :--- | :--- | :---: | :--- |
| **SO** | Windows 11 Pro (64-bit, build 26300) | **Óptimo** | 100 % compatible con Godot 4.7.2 .NET y Vulkan. |
| **CPU** | AMD Ryzen 5 5500 (6C / 12T) | **Bueno** | Sobrado para Godot + C# + simulaciones 64-bit. Evitá compilar Godot en C++. |
| **RAM** | **16 GB** (15,79 GB útiles) | **Ajustado (cuello de botella)** | **Godot 4.7 .NET (~500–900 MB) es mucho más liviano que Unity 6 (6–10 GB con VS)** en esta PC. Cerrá Blender mientras depurás. Upgrade futuro recomendado: 32 GB. |
| **GPU** | **NVIDIA RTX 3050 (6 GB VRAM)**, Driver 610.88, Vulkan 1.4.341 | **Bueno (ojo VRAM)** | Forward+ Vulkan + Reverse-Z sin problema si usás **Viewport único** primero, compresión **KTX2 / BC7** y Horizon-Map a 20–25 m/px (~16–32 MB). |
| **Disco `C:`** | **149,6 GB libres** de 930,5 GB | **Suficiente** | El stack inicial ocupa **< 3 GB** (sin bajar QGIS). |

### 5.2 Ya instalado en tu PC
- **Git `2.55.0` + Git LFS `3.7.1`** ✅
- **`.NET SDK 10.0.401`** ✅ *(compila `net8.0`, pero Godot 4.7.2 exige el runtime `.NET 8.0` al arrancar)*
- **Visual Studio Community 2026 (`18.10.3`)** y **2022 (`17.14.41`)** con C++ MSVC ✅
- **VS Code (`1.148.0`)** ✅ | **Python `3.12.10`** ✅ | **Vulkan `1.4.341`** ✅ | **Winget** ✅ *(y Unity 6 `6000.3`–`6000.5`)*

---

### 5.3 Checklist Exacta de Instalación (Sin bugs ni bloat)

#### Nivel 1 — Solo 2 cosas obligatorias para el Día 1 (~2 horas de setup)

1. **`.NET 8.0 SDK (LTS)` — Obligatorio para ejecutar Godot 4.7.2 `.NET` (`hostfxr`):**
   ```powershell
   winget install Microsoft.DotNet.SDK.8
   ```
   Verificá luego con `dotnet --list-sdks` que convivan `8.0.x` y `10.0.401`.
   - *Nota Godot 4.8:* Godot 4.8 RC1 salió el 27/11/2026 con **`.NET 10` nativo** y `Trail3D`. Arrancá Fase 0 en **4.7.2 estable (`net8.0`)** y cuando salga **`4.8.1-stable`** migrarás ambos `.csproj` a `net10.0` en 5 minutos.

2. **Godot Engine 4.7.2 — Edición `.NET` (Windows x64):**
   - Descargá **`Godot_v4.7.2-stable_mono_win64.zip`** desde `https://godotengine.org/download/windows/` y descomprimilo en `C:\Dev\Godot\Godot_v4.7.2-stable_mono_win64\`.
   - **⚠️ TRAMPA CLÁSICA DE WINDOWS:** El `.zip` trae dos ejecutables (`Godot_v4.7.2-stable_mono_win64.exe` y `..._console.exe`). **Apuntá tu debugger SIEMPRE a `Godot_v4.7.2-stable_mono_win64.exe` (NUNCA a `_console.exe`)**, o te enganchás al proceso *wrapper* padre y no frenará ningún *breakpoint* C#.

3. **Tu IDE de C# (elegí UNO):**
   - **Opción A (Recomendada — ya instalada en tu PC): Visual Studio Community 2026 (`18.10.3`)**
     - Consume menos UI-RAM que VS 2022 y trae **Diagnostic Tools nativos para perfilar memoria GC y CPU en C#** gratis (algo que el profiler de Godot no puede ver). Solo asegurate en *Visual Studio Installer* de tener el workload **Desarrollo de escritorio de .NET**.
   - **Opción B (Alternativa ultra-liviana): VS Code + `C# Dev Kit`**
     ```powershell
     code --install-extension ms-dotnettools.csdevkit
     ```
     Configurá un `.vscode/launch.json` estándar con `"type": "coreclr"` apuntando a `Godot_v4.7.2-stable_mono_win64.exe` (opcionalmente la extensión de Godot 4 `woberg.godot-dotnet-tools`).
     - **❌ NO instales `neikeq.godot-csharp-vscode`:** es una extensión obsoleta de **Godot 3.x (Mono)** que rompe proyectos de Godot 4 `.NET`.

#### Nivel 2 — Instalar recién al llegar a Fases 1B y 2

4. **RenderDoc** *(Fase 1A — depuración de Reverse-Z, Rayleigh y VRAM en tu RTX 3050)*:
   ```powershell
   winget install BaldurKarlsson.RenderDoc
   ```
5. **Pipeline LOLA + Horizon-Map en Python 3.12 (reemplaza QGIS de 3+ GB)** *(Fase 1B — ~150 MB en un `venv` local)*:
   ```powershell
   python -m venv tools\.venv
   tools\.venv\Scripts\pip install rasterio pyproj numpy scipy
   ```
   Permite un script versionado en Git que reproyecta el DEM Estereográfico Polar de NASA LRO LOLA, lo escala 1:5 y hornea vectorizado las 2 texturas `RGBA8` de 8 acimuts del *Horizon-Map*.
6. **Blender LTS + Texturas/Audio** *(Fase 2)*:
   - `winget install BlenderFoundation.Blender` (modelado `.glb`)
   - **Material Maker** (`https://www.materialmaker.org/`, hecho en Godot para PBR procedurales)
   - `winget install KDE.Krita` y `winget install Audacity.Audacity`

#### Nivel 3 — Qué NO instalar
- ❌ **SCons / `godot-cpp` / CMake / Ninja / `Zylann/godot_voxel` / QGIS_LTR / `neikeq.godot-csharp-vscode` / Docker**.

---

## 6. Veredicto Independiente de Gemini 4 Carbon (High) (`carbon-reviewer`)

Además de la primera auditoría adversarial (`pro`), se ejecutó la revisión independiente con **Gemini 4 Carbon (High)** (`gemini-4-carbon-high`) en modo solo lectura sobre el documento original y nuestro plan previo.

### Puntuación independiente de Carbon-High
- **Viabilidad técnica en Godot 4.7.2 (.NET):** **`7,0 / 10`** *(resaltando que Godot es objetivamente mejor calce que Unity 6 para tus 16 GB de RAM y física Jolt, pero con fricción real en BVH/singularidades/escalado)*.
- **Alcance original (10–12 meses, todo junto):** **`0,5 / 10`** (*"abandono garantizado antes del mes 5"*).
- **Estrategia "Dos Productos / Capítulo 1 primero":** **`8,5 / 10` en estrategia / `6,0 / 10` en horas previas** *(recalibradas en la Sección 4 a `1.000–1.500 h` con recortes `1A/1B`, `1.350–1.900 h` sin recortes, y `4.500–7.000+ h` para el juego completo)*.

### Tabla de hallazgos clave de Carbon-High (ya integrados en este documento)

| # | Hallazgo de Gemini 4 Carbon (High) | Corrección aplicada |
| :-: | :--- | :--- |
| 1 | **Colapso físico en escala 1:5:** SSTO trivial de acero (`MR=4,77`), Sutton-Graves cae a `<9 %` (`16,6 W/cm²`, matando Avcoat/PICA-X) y atmósfera burbuja | Agregadas **leyes de escalado 1:5** en `SimRulesConfig` ($\varepsilon \times 2{,}2\text{–}2{,}5$, Sutton-Graves $\times 11{,}18$, atmósfera $\times 0{,}75\text{–}0{,}80$) + test `xUnit` dedicado |
| 2 | **Kepler elíptico explota en hipérbolas lunares ($e > 1$)** y **Barrowman falla en reentrada de espaldas ($\alpha \approx 180^\circ$)** | Cambiado a **Variables Universales (Stumpff)** y **Barrowman + crossflow 360° / newtoniana ($\sin^2\theta$)** |
| 3 | **`max_linear_velocity = 500 m/s` en Jolt** frena etapas descartadas supersónicas; saltos de CoM al PID; riesgo de doble compensación $\Delta\mathbf{v}$ | Subir límite a `2.500–5.000 m/s`, testear pivote Jolt en Fase 0 y alimentar el D-term del PID solo con $\boldsymbol{\omega}$ medida |
| 4 | **Tirones BVH (20–80 ms)** al crear `ConcavePolygonShape3D` y sobre-ingeniería de `RenderingServer` crudo + Dual-Viewport ("cohete negro" sin Earthshine) | Pool de **~300 `MeshInstance3D`/`StaticBody3D`**, colisiones solo a `<3 km` (1/frame en `ThreadPool`, sin *skirts*), y **Viewport Único Reverse-Z** primero |
| 5 | **Partir Fase 1 en `1A` (Luna procedural) y `1B` (LOLA + Horizon-Map `2×RGBA8` 20–25 m/px)** | Fase 1 dividida en `1A` y `1B`; `LunarBaseCatchUpSim` borrado de `SimCore` v1.0; `SurfaceState` separado de `OrbitalState` desde JSON v1 |
| 6 | **Bug factual en guía de setup:** `neikeq.godot-csharp-vscode` es solo Godot 3 y rompe Godot 4 .NET; trampa de `_console.exe`; QGIS (3 GB) innecesario teniendo Python 3.12 | Eliminado `neikeq`, priorizado **VS 2026 (ya instalado, con profiler GC)** o VS Code + `csdevkit` apuntando a `.exe` (no `_console.exe`), y reemplazado QGIS por `rasterio/pyproj/numpy/scipy` |

---

## 7. Plan Exacto de Día 1 y Criterios de Verificación de Fase 0

### Arranque en 2 horas (Día 1)
1. **Instalar solo 2 cosas:**
   - `winget install Microsoft.DotNet.SDK.8` (verificar `8.0.x` y `10.0.401` con `dotnet --list-sdks`).
   - Descomprimir `Godot_v4.7.2-stable_mono_win64.zip` en `C:\Dev\Godot\`.
2. **Configurar IDE + Breakpoint:**
   - Abrir con **Visual Studio 2026** (o VS Code + `ms-dotnettools.csdevkit`), apuntar el lanzador a `Godot_v4.7.2-stable_mono_win64.exe` (nunca `_console.exe`) y verificar que frene un *breakpoint* en `_Ready()`.
3. **Semana 1 — Cero 3D, solo `SimCore` + `xUnit` (`net8.0`):**
   - Crear `ExploradorEspacial.sln` con `SimCore` y `SimCore.Tests`, implementar `Atmosphere1976`, `RocketMassSteiner`, `SuttonGravesScaled` y `UniversalKeplerPropagator`, y calibrar la tabla de balance 1:5 antes de modelar nada.

### Criterios de Verificación de Fase 0 (`dotnet test`)
- **U.S. Standard Atmosphere 1976:** Error `< 0,1 %` frente a tablas NASA (0 m a 84,85 km) + compresión vertical `0,78×` en modo 1:5.
- **Tsiolkovski + Calibración 1:5:** En 1:1 reproduce $MR=19{,}99 > 12{,}50$; en 1:5 calibrado verifica que 1 etapa de acero 301 **no** llega a LEO, 2 etapas llegan justo a LEO, y la ida/vuelta lunar exige 3–4 etapas con Al-Li 2195.
- **Sutton-Graves 1:1 y 1:5:** `13,64 W/cm²` (NASA) y `161,2 W/cm²` (Apollo 1:1); en 1:5 calibrado ($\times 11{,}18$) verifica que LI-900 falla en retorno lunar y Avcoat/PICA-X sobrevive.
- **Variables Universales + SOI Brent:** Sin `NaN` en elipses ($e=0{,}7$), parábolas ($e=1$) e hipérbolas lunares ($e=1{,}4$), y cruce exacto de SOI sin *tunneling* a `100.000×`.
- **Escena Vertical Slice en Godot 4.7.2:** Validar pivote de `JoltBody3D` al mover `center_of_mass`, separación de etapa a `> 600 m/s` con `max_linear_velocity = 5000`, y 3+ rebases de *Krakensbane* con cero *jitter*.
