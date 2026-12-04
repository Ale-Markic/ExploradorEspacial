# Backlog Profesional y Gestión de Proyecto — Explorador Espacial

Esta carpeta concentra la planificación ágil profesional (**Épicas → Features → User Stories / Technical Issues / Spikes / QA Tasks / Gates**), las definiciones formales de **DoR** y **DoD**, la estrategia de **QA continua por sprint** y la sincronización automatizada hacia **GitHub Issues**, **Milestones** y **GitHub Projects (v2)**.

---

## 1. Índice de Documentos

| Archivo | Propósito |
| :--- | :--- |
| [`DOR_Y_DOD.md`](./DOR_Y_DOD.md) | **Estándares de ingeniería ágil:** jerarquía de 4 niveles, flujo Kanban con columna **`QA`**, **Definition of Ready (DoR)**, **Definition of Done (DoD)**, estrategia de QA de 5 niveles y clasificación de severidades (`P0`–`P3`). |
| [`backlog.json`](./backlog.json) | **Fuente de verdad estructurada (`schema 2.1.0` — Nivel Corporativo Autocontenido):** `7 Épicas`, `20 Features`, `31 labels`, `7 milestones`, `7 campos` de GitHub Projects v2, reglas `dor`/`dod` y **`77 ítems ejecutables`** (`21 User Stories` con Gherkin estricto, `23 Technical Issues`, `2 Spikes`, `15 QA Tasks` con matrices `TC-01`..`TC-0N`, `3 Gates` con protocolos `GO`/`NO-GO`, `13 Épicas Cap. 2` con desglose futuro), cada uno con `context`, `description` técnica/funcional detallada, `implementation_steps`, `in_scope`/`out_of_scope`, `deliverables`, `risks_and_mitigations`, `references`, `acceptance_criteria`, `qa_verification`, `dor_checklist` y `dod_checklist`. |
| [`backlog.csv`](./backlog.csv) | **Exportación tabular (UTF-8 con BOM para Excel / Google Sheets / Jira):** los mismos `77 ítems` en `29 columnas` corporativas completas (`Contexto`, `Especificación Detallada`, `Plan de Implementación`, `Alcance Incluido / Fuera de Alcance`, `Entregables`, `Riesgos y Mitigaciones`, `Criterios de Aceptación`, `Verificación QA`, `Referencias`, `DoR`, `DoD`, `Dependencias` y `Labels`). |
| [`SPRINT_0_DETALLADO.md`](./SPRINT_0_DETALLADO.md) | **Guía operativa de Sprint 0 (`134 h`, `FEAT-01`..`FEAT-03`):** setup exacto para esta PC (`.NET 8.0 SDK`, `Godot 4.7.2 .NET`, trampa `_console.exe`, VS 2026 / VS Code), `ExploradorEspacial.sln`, leyes `1:5`, JSON v1 (`OrbitalState` vs `SurfaceState`), `ADR-001`..`ADR-006`, `QA-001` y checklist **`GATE-01` (`Go/No-Go #1`)**. |
| [`BACKLOG_COMPLETO.md`](./BACKLOG_COMPLETO.md) | **Backlog corporativo completo con paridad 100 % respecto a GitHub Issues:** Resumen ejecutivo, mapa de `20 Features`, índices por Milestone/Sprint con enlaces directos, matriz `QA-001`..`QA-015` y las **77 fichas técnicas autocontenidas completas** (`Cap. 1: 1.372 h` con `214 h` QA = `15,6 %`; `Cap. 2: 4.300 h` congelado post `GATE-03`). |
| [`../../scripts/github/sync_to_github.ps1`](../../scripts/github/sync_to_github.ps1) | **Script idempotente (Windows PowerShell 5.1):** sincroniza repositorio, `31 labels`, `7 milestones`, `77 issues` (renderizando todas las secciones corporativas: Contexto, Historia de Usuario, Especificación Detallada, Plan de Implementación, Alcance In/Out, Entregables, Riesgos y Mitigaciones, Criterios de Aceptación, Verificación QA, Referencias, DoR y DoD) y GitHub Project v2 con sus `7 campos`. |

---

## 2. Taxonomía de Labels (`31 labels`)

### Prioridad (4)
- `P0-critico` (`#B60205`) — Bloqueante para el hito o gate `Go/No-Go`.
- `P1-alto` (`#D93F0B`) — Esencial para el valor principal del sprint.
- `P2-medio` (`#FBCA04`) — Pulido relevante o expansión inicial Cap. 2.
- `P3-bajo` (`#0E8A16`) — Expansión tardía Cap. 2.

### Fase / Capítulo (7)
- Capítulo 1 (Producto 1.0): `fase-0`, `fase-1a`, `fase-1b`, `fase-2`.
- Capítulo 2 (Post-1.0): `cap-2-fase-3`, `cap-2-fase-4`, `cap-2-fase-5`.

### Tipo de Ítem (6)
- `tipo:user-story` (`#0E8A16`) — Historia de Usuario (`US-XXX`, *Como / Quiero / Para* + Gherkin).
- `tipo:tech-issue` (`#0969DA`) — Issue Técnico / Enabler (`TECH-XXX`).
- `tipo:spike` (`#FEF2C0`) — Investigación técnica acotada (`SPIKE-XXX`).
- `tipo:qa` (`#E11D21`) — Tarea explícita de QA (`QA-XXX`).
- `tipo:gate` (`#B60205`) — Gate formal `Go/No-Go` o Release (`GATE-XX`).
- `tipo:epic` (`#3E4B9E`) — Épica de alto nivel de Capítulo 2 (`EPIC-XXX`).

### Área / Módulo Técnico (14)
- `area:devops-setup`, `area:simcore`, `area:godot`, `area:fisica-jolt`, `area:orbital`, `area:terreno-lola`, `area:shaders-vfx`, `area:vab`, `area:ui-hud`, `area:materiales`, `area:persistencia`, `area:arte-audio`, `area:qa`, `area:base-lunar-isru`.

---

## 3. Esquema de GitHub Projects (v2) (`7 campos`)

- **Nombre del Project:** `ExploradorEspacial — Roadmap & Backlog`
- **Flujo Kanban (`Estado`):** `Backlog` → `Ready` → `In Progress` → `In Review` → **`QA`** → `Done`

| Campo | Tipo GitHub Projects v2 | Valores / Unidad |
| :--- | :--- | :--- |
| `Tipo` | `SINGLE_SELECT` | `User Story`, `Technical Issue`, `Spike`, `QA Task`, `Gate`, `Epic` |
| `Feature` | `TEXT` | Identificador y título de la Feature padre (ej. `FEAT-02 — Motor Matemático SimCore...`) |
| `Sprint` | `SINGLE_SELECT` | `Sprint 0` .. `Sprint 16` |
| `Prioridad` | `SINGLE_SELECT` | `P0`, `P1`, `P2`, `P3` |
| `Estado` | `SINGLE_SELECT` | `Backlog`, `Ready`, `In Progress`, `In Review`, `QA`, `Done` |
| `Estimación` | `NUMBER` | Horas estimadas (`estimate_hours`) |
| `Story Points` | `NUMBER` | Story points Fibonacci (`story_points`) |

---

## 4. Guía de Sincronización con GitHub (cuando decidas subirlo)

### Paso 1 — Autenticar `gh` con permiso `project` (una sola vez)
```powershell
$env:Path = "$env:Path;C:\Program Files\GitHub CLI"
gh auth login -s project
```

### Paso 2 — Simular sin cambios reales (`-DryRun`)
```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\github\sync_to_github.ps1 -DryRun
```

### Paso 3 — Sincronizar todo en GitHub (repositorio privado por defecto)
```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\github\sync_to_github.ps1 -Visibility private
```

*(El script es **100 % idempotente y no destructivo**: empareja issues por su prefijo `[US-XXX]` / `[TECH-XXX]` / `[SPIKE-XXX]` / `[QA-XXX]` / `[GATE-XX]` / `[EPIC-XXX]`, actualiza metadatos, Historia de Usuario, Criterios de Aceptación, Verificación QA, DoR y DoD sin duplicar, y **preserva el campo `Estado`** de tarjetas ya movidas en el tablero salvo que pases explícitamente `-ResetStatus`.)*
