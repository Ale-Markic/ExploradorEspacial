# Estándares de Ingeniería Ágil: Jerarquía, DoR, DoD y Política de QA — Explorador Espacial

> **Propósito:** Establecer las reglas operativas profesionales que gobiernan el ciclo de vida de todo ítem en [`backlog.json`](./backlog.json), [`BACKLOG_COMPLETO.md`](./BACKLOG_COMPLETO.md) y **GitHub Projects v2**, asegurando calidad verificable desde el **Sprint 0** hasta el lanzamiento del **Producto 1.0** y el futuro **Capítulo 2**.

---

## 1. Jerarquía de Trabajo (4 Niveles con Trazabilidad Completa)

```text
Épica (EP-01 .. EP-07)              → Gran iniciativa estratégica alineada a un Milestone (M0..M5)
  └── Feature (FEAT-01 .. FEAT-20)  → Capacidad funcional o bloque arquitectónico entregable
        ├── User Story (US-XXX)     → Valor directo al jugador o usuario ("Como / Quiero / Para" + Gherkin)
        ├── Technical Issue (TECH-XXX) → Habilitador técnico, motor físico, shader, pipeline o tooling
        ├── Spike (SPIKE-XXX)       → Experimento acotado en tiempo para reducir incertidumbre técnica
        ├── QA Task (QA-XXX)        → Diseño/ejecución de pruebas, regresión, performance (VRAM/GC/FPS) y playtest
        └── Gate (GATE-XX)          → Decisión formal Go/No-Go o hito de Release
```

### Regla de no duplicación de esfuerzo en GitHub Projects v2
- Las **Épicas (`EP-XX`)** y **Features (`FEAT-XX`)** estructuran el producto y se reflejan en el campo **`Feature`** y en la tabla de trazabilidad de cada Issue.
- Las horas (`Estimación`) y `Story Points` se cargan **únicamente en los ítems ejecutables** (`US-XXX`, `TECH-XXX`, `SPIKE-XXX`, `QA-XXX`, `GATE-XX` y `EPIC-XXX` de Cap. 2) para evitar doble conteo en las vistas sumatorias de GitHub Projects v2.

---

## 2. Flujo Kanban Oficial (GitHub Projects v2)

| Columna (`Estado`) | Significado operativo | Regla de paso a la siguiente columna |
| :--- | :--- | :--- |
| **`Backlog`** | Ítem identificado y priorizado a nivel roadmap, todavía no refinado para entrar a sprint. | Cumple el **100 % de la DoR** correspondiente a su tipo. |
| **`Ready`** | Ítem refinado, estimado, sin bloqueos abiertos y listo para tomarse en el sprint activo. | El responsable lo asigna y comienza la implementación. |
| **`In Progress`** | Desarrollo técnico, documentación o diseño de pruebas en ejecución activa. | Código/assets completos, compilación limpia y tests locales en verde. |
| **`In Review`** | Revisión de código/arquitectura, verificación de ADRs y chequeo de estándares C# `net8.0`. | Sin observaciones críticas pendientes de código o diseño. |
| **`QA`** | Ejecución formal de criterios de aceptación, pruebas de regresión, rendimiento (FPS/VRAM/GC) o *playtest*. | Cero bugs `P0`/`P1` abiertos y evidencia de verificación registrada. |
| **`Done`** | Cumple el **100 % de la DoD** y los criterios de aceptación están validados. | Cierre del issue; si es un Gate, habilita el siguiente Milestone. |

---

## 3. Definition of Ready (DoR)

> Ningún ítem puede moverse de **`Backlog`** a **`Ready`** ni ingresar a un Sprint activo si no cumple la **DoR Global** más la **DoR específica de su tipo**.

### 3.1 DoR Global (obligatoria para todos los ítems)
- [ ] **Trazabilidad completa:** tiene asignados `epic_id`, `feature_id`, `milestone`, `sprint`, `priority` y `labels` coherentes.
- [ ] **Alcance acotado e inequívoco:** está claro qué entra y qué queda explícitamente fuera del alcance.
- [ ] **Dependencias resueltas o planificadas:** todos los ítems listados en `dependencies` están en `Done` o agendados antes dentro del mismo sprint.
- [ ] **Estimación consensuada:** cuenta con `estimate_hours` y `story_points` (Fibonacci); ningún ítem de Cap. 1 supera `13 SP` sin justificarse o dividirse.
- [ ] **Criterios de aceptación medibles:** al menos 3 criterios verificables (sin frases ambiguas como *"que ande rápido"* o *"que se vea bien"*).
- [ ] **Estrategia de prueba identificada:** se sabe cómo se va a validar (`xUnit`, prueba en escena Godot, RenderDoc, profiler GC o prueba manual con guion).

### 3.2 DoR Específica por Tipo de Ítem
- **User Story (`US-XXX`):**
  - [ ] Redactada en formato estándar **`Como [rol], quiero [capacidad], para [valor/beneficio]`**.
  - [ ] Criterios de aceptación expresados en formato **Gherkin (`Dado / Cuando / Entonces`)** cubriendo escenario principal y al menos un caso borde o fallo.
  - [ ] Sin contradicciones con las reglas físicas de `INFORME_VIABILIDAD_Y_ROADMAP.md` (escala `1:5` calibrada, 2 modos físicos, Ascenso Directo en Cap. 1).
- **Technical Issue (`TECH-XXX`) y Spike (`SPIKE-XXX`):**
  - [ ] Interfaces, entradas/salidas o contratos de datos definidos (ej. esquema JSON v1, API de `SimCore`, límites de Jolt).
  - [ ] Para `SPIKE-XXX`: pregunta técnica concreta a responder, límite estricto de tiempo (*timebox*) y artefacto de salida esperado (ADR o reporte de benchmark).
- **QA Task (`QA-XXX`):**
  - [ ] Matriz de casos de prueba o escenarios críticos listados antes de ejecutar.
  - [ ] Entorno, build objetivo, métricas umbral (FPS, VRAM, GC, tolerancia numérica) y datos de prueba definidos.
- **Gate (`GATE-XX`):**
  - [ ] Todos los ítems `P0` y `QA-XXX` del Milestone asociados están en `Done` (o documentados como excepción explícita).

---

## 4. Definition of Done (DoD)

> Ningún ítem puede cerrarse ni pasar a **`Done`** si no satisface la **DoD Global** y la **DoD específica de su tipo**.

### 4.1 DoD Global (obligatoria para todos los ítems de código/escena)
- [ ] **Criterios de aceptación al 100 %:** todos los checkboxes del issue están verificados y pasan.
- [ ] **Compilación limpia (`net8.0`):** `dotnet build` compila con `0` errores y `0` warnings nuevos; `SimCore` mantiene **cero dependencias de `GodotSharp`**.
- [ ] **Pruebas automatizadas en verde:** `dotnet test` ejecuta `SimCore.Tests` al 100 % en `< 1 s` sin tests deshabilitados ni rotos.
- [ ] **Cero regresiones de runtime en Godot 4.7.2:** la escena afectada corre sin errores ni warnings nuevos en consola de Godot (colisionadores en escala `(1,1,1)`, sin fugas de `AssemblyLoadContext`).
- [ ] **Presupuesto de hardware respetado (PC objetivo: Ryzen 5 5500 / 16 GB RAM / RTX 3050 6 GB):**
  - VRAM de escena `<= 4,8 GB` (objetivo `< 4,5 GB` en Fase 1A).
  - Sin asignaciones innecesarias en bucles físicos calientes (`_PhysicsProcess` / `_IntegrateForces`) ni pausas GC Gen2 perceptibles.
- [ ] **Validación QA completada:** el ítem pasó por la columna `QA`, sin bugs abiertos de severidad **`P0` (Crítico)** ni **`P1` (Alto)**.
- [ ] **Documentación y trazabilidad al día:** ADRs, esquemas JSON o documentación afectada (`docs/backlog/`, `docs-web/` si cambia alguna fórmula/constante) reflejan el cambio.

### 4.2 DoD Específica por Tipo de Ítem
- **User Story (`US-XXX`):**
  - [ ] Todos los escenarios Gherkin (`Dado / Cuando / Entonces`) fueron ejecutados y aprobados en flujo real de usuario (no solo por código).
  - [ ] Textos de UI, alertas de ingeniería y feedback visual/sonoro son comprensibles sin leer código fuente.
- **Technical Issue (`TECH-XXX`) y Spike (`SPIKE-XXX`):**
  - [ ] Pruebas unitarias `xUnit` agregadas para toda lógica pura de `SimCore` (con benchmarks NASA/Apollo cuando aplique).
  - [ ] Para `SPIKE-XXX`: hallazgos documentados en un ADR o nota técnica en `docs/` y decisión accionable comunicada al backlog.
- **QA Task (`QA-XXX`):**
  - [ ] Reporte breve de ejecución registrado en el issue (fecha, commit/build, matriz de resultados pass/fail, métricas medidas de FPS/VRAM/GC).
  - [ ] Todo defecto encontrado fue abierto como bug con severidad (`P0`–`P3`), pasos de reproducción y evidencia; cero `P0`/`P1` bloqueantes sin resolver.
- **Gate / Release (`GATE-XX`):**
  - [ ] Checklist completo del Gate firmado y archivado.
  - [ ] Para `GATE-03` (Release 1.0): paquete Windows x64 probado en directorio limpio, tag `v1.0.0` validado y decisión formal documentada sobre Capítulo 2.

---

## 5. Política y Estrategia de QA (Calidad Continua por Sprint)

En un simulador aeroespacial realista, dejar QA para el último sprint garantiza acumulación fatal de regresiones físicas. Por eso **cada sprint incluye al menos una `QA Task` explícita (`QA-001`..`QA-015`)** cubriendo cinco niveles de verificación:

| Nivel de QA | Herramienta / Método | Frecuencia | Qué protege |
| :--- | :--- | :--- | :--- |
| **1. Verificación Matemática y Regresión Unitaria** | `SimCore.Tests` (`xUnit`, `dotnet test`) | En cada PR/commit y al cierre de cada sprint | Exactitud contra tablas NASA/Apollo 1:1, balance de leyes `1:5`, cero `NaN` en Variables Universales, redondeo de persistencia JSON. |
| **2. QA de Integración Física en Motor** | Escenas de prueba en `Godot 4.7.2 .NET` + *Visible Collision Shapes* | Sprints 0, 1, 2, 3, 5, 6, 11 | Pivote Jolt, *Krakensbane* 0 *jitter*, `ConcavePolygonShape3D` sin *skirts*, separación supersónica, *Ground Clamps*, *Docking*. |
| **3. QA de Rendimiento, Memoria y GPU** | Visual Studio 2026 Diagnostic Tools / `dotnet-trace` + **RenderDoc** | Sprints 0, 1, 4, 5, 8, 9, 10 | Techo `<= 4,8 GB` VRAM en RTX 3050 6 GB, RAM `<= 5 GB` en 16 GB, `>= 60 FPS` (`p99 < 20 ms`), picos BVH `< 4 ms`, 0 pausas GC Gen2. |
| **4. QA Funcional, Edge Cases y *Soak Testing*** | Guiones de caja negra, *fuzzing* de VAB, sesiones continuas de 60 min | Sprints 4, 6, 7, 9, 10 | *Undo/Redo* del VAB, exploits económicos/SSTO, corrupción de guardado/carga, *Time Warp* `100.000×`, estabilidad en sesiones largas. |
| **5. QA de Usabilidad y *Playtesting* Externo** | Guiones observacionales con 5+ testers externos + triage de bugs | Sprint 10 (pre-Release 1.0) | Curva de aprendizaje, claridad del Navball/MapView/alertas de ingeniería, completitud sin ayuda de Misiones 1 y 2. |

### Clasificación de Severidad de Defectos (Bugs)
- **`P0 — Bloqueante / Crítico`:** Crash, corrupción de partida, *tunneling* de SOI, ruptura de física (*Kraken*), imposibilidad de completar misión o fallo de tests `SimCore`. **Bloquea el cierre del sprint y de cualquier Gate.**
- **`P1 — Alto`:** Error físico notable (> 5 % de desvío), exploit que rompe la progresión 1:5, fuga de memoria/VRAM sobre el techo de 4,8 GB o caída sostenida `< 45 FPS` en RTX 3050. **Debe resolverse antes de pasar a `Done` el milestone.**
- **`P2 — Medio`:** Glitches visuales menores, fricción de UI con *workaround* claro o desajustes cosméticos. **Se planifica para el siguiente sprint.**
- **`P3 — Bajo`:** Mejoras estéticas menores o textos no críticos. **Va al backlog de pulido.**
