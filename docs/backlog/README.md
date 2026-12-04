# Backlog y Gestión de Proyecto — Explorador Espacial

Esta carpeta concentra la planificación operativa, la fuente de verdad estructurada del backlog y la guía de sincronización automatizada hacia **GitHub Issues**, **Milestones** y **GitHub Projects (v2)** para el proyecto **Explorador Espacial**.

---

## 1. Índice de Documentos

| Archivo | Propósito |
| :--- | :--- |
| [`backlog.json`](./backlog.json) | **Fuente de verdad estructurada (JSON válido):** `30 labels`, `7 milestones`, `4 campos custom` de GitHub Projects v2 y `64 issues` (`EE-001`..`EE-064`) con criterios de aceptación verificables, dependencias, horas y story points. |
| [`SPRINT_0_DETALLADO.md`](./SPRINT_0_DETALLADO.md) | **Guía de máximo detalle para el Sprint 0 (Fase 0):** setup exacto para la PC auditada (`.NET 8.0 SDK`, `Godot 4.7.2 .NET`, trampa `_console.exe`, VS 2026 / VS Code), inicialización de `ExploradorEspacial.sln`, leyes de escalado `1:5`, esquemas JSON v1 (`OrbitalState` vs `SurfaceState`), `ADR-001`..`ADR-006` y checklist **`Go/No-Go #1`**. |
| [`BACKLOG_COMPLETO.md`](./BACKLOG_COMPLETO.md) | **Roadmap operativo por sprints y milestones:** desglose completo de Capítulo 1 / Producto 1.0 (`Sprints 0–10`, `1.244 h`) y épicas de Capítulo 2 (`Sprints 11–16`, `4.000 h`), tabla de calendario, dependencias y criterios de salida por milestone. |
| [`../../scripts/github/sync_to_github.ps1`](../../scripts/github/sync_to_github.ps1) | **Script idempotente (Windows PowerShell 5.1):** crea el repositorio en GitHub (si no existe `origin`), sincroniza labels, milestones e issues sin duplicar, crea/configura el GitHub Project v2 y sube la rama local. |

---

## 2. Taxonomía de Labels (`30 labels`)

### Prioridad (4)
- `P0-critico` (`#B60205`) — Bloqueante para el sprint, hito o gate `Go/No-Go`.
- `P1-alto` (`#D93F0B`) — Esencial para completar el valor principal del sprint.
- `P2-medio` (`#FBCA04`) — Importante; pulido secundario o épicas iniciales de Capítulo 2.
- `P3-bajo` (`#0E8A16`) — Expansión tardía de Capítulo 2 (rovers, ISRU, puerto lunar).

### Fase / Capítulo (7)
- Capítulo 1 (Producto 1.0): `fase-0`, `fase-1a`, `fase-1b`, `fase-2`.
- Capítulo 2 (Post-1.0): `cap-2-fase-3`, `cap-2-fase-4`, `cap-2-fase-5`.

### Área / Módulo Técnico (14)
- `area:devops-setup`, `area:simcore`, `area:godot`, `area:fisica-jolt`, `area:orbital`, `area:terreno-lola`, `area:shaders-vfx`, `area:vab`, `area:ui-hud`, `area:materiales`, `area:persistencia`, `area:arte-audio`, `area:qa-gate`, `area:base-lunar-isru`.

### Tipo de Ítem (5)
- `tipo:tarea`, `tipo:historia`, `tipo:epica`, `tipo:gate`, `tipo:investigacion`.

---

## 3. Esquema de GitHub Projects (v2)

- **Nombre del Project:** `ExploradorEspacial — Roadmap & Backlog`
- **Campos personalizados configurados automáticamente por `sync_to_github.ps1`:**

| Campo | Tipo GitHub Projects v2 | Valores / Unidad |
| :--- | :--- | :--- |
| `Sprint` | `SINGLE_SELECT` | `Sprint 0` .. `Sprint 16` |
| `Prioridad` | `SINGLE_SELECT` | `P0`, `P1`, `P2`, `P3` |
| `Estado` | `SINGLE_SELECT` | `Backlog`, `Ready`, `In Progress`, `In Review`, `Done` |
| `Estimación` | `NUMBER` | Horas estimadas (`estimate_hours`) |

---

## 4. Guía Exacta de Sincronización con GitHub (Ejecución Mañana)

> **Estado actual:** `GitHub CLI (gh 2.106.1)` ya está instalado en `C:\Program Files\GitHub CLI\gh.exe` y el repositorio Git local ya está inicializado en `main` con los commits limpios listos. Solo falta autenticarse una vez con scope `project` (acción interactiva que se realiza manualmente).

### Paso 1 — Autenticar `gh` con permiso `project` (una sola vez)

Abrí una nueva ventana de **Windows PowerShell** en la raíz del proyecto (`C:\Users\Usuario\Desktop\Stuff\Proyectos\ExploradorEspacial`) y ejecutá:

```powershell
$env:Path = "$env:Path;C:\Program Files\GitHub CLI"
gh auth login -s project
```

*(Seguí el prompt de GitHub en navegador; al terminar verificá con `gh auth status` que aparezca `project` dentro de `Token scopes`.)*

### Paso 2 — Simular sin cambios reales (`-DryRun`)

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\github\sync_to_github.ps1 -DryRun
```

### Paso 3 — Sincronizar todo en GitHub (repositorio privado por defecto)

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\github\sync_to_github.ps1 -Visibility private
```

*(Si preferís repositorio público, usá `-Visibility public`. El script es **100 % idempotente y no destructivo**: si lo corrés de nuevo tras editar `backlog.json`, actualiza labels, milestones, issues y los campos `Sprint`, `Prioridad` y `Estimación` sin crear duplicados, **preservando el campo `Estado`** de las tarjetas que ya hayas movido a `In Progress`/`In Review`/`Done`. Si alguna vez querés forzar el reseteo de `Estado` desde `backlog.json`, pasá explícitamente `-ResetStatus`.)*

### Qué realiza automáticamente el script
1. Verifica `gh`, autenticación activa y presencia exacta del scope `project` en `Token scopes` (sin confundirlo con `read:project`).
2. Comprueba `git remote -v`; si no existe `origin`, crea `ExploradorEspacial` (respetando `-Owner` si se especifica) en GitHub (`gh repo create <owner>/ExploradorEspacial --private --source=. --remote=origin`).
3. Crea o actualiza las **30 labels** definidas en `backlog.json`.
4. Crea o actualiza los **7 milestones** (`M0`..`M5`) sin duplicarlos.
5. Crea o actualiza los **64 issues** (`EE-001`..`EE-064`), emparejándolos por su prefijo `[EE-XXX]`, con cuerpo completo en Markdown (descripción, criterios de aceptación en checkboxes, dependencias, estimación y story points), labels y milestone.
6. Crea o reutiliza el GitHub Project v2 **`ExploradorEspacial — Roadmap & Backlog`**, lo vincula a la pestaña *Projects* del repositorio (`gh project link`), configura los 4 campos (`Sprint`, `Prioridad`, `Estado`, `Estimación`), agrega los issues al proyecto y asigna sus valores de campo (asignando `Estado` solo a ítems nuevos salvo `-ResetStatus`).
7. Hace `git push -u origin main` y muestra las URLs finales del repositorio y del Project.
