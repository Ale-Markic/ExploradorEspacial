# Reporte Nocturno — Explorador Espacial (`Overnight.md`)

> **Fecha de cierre:** 4 de diciembre de 2026 (ejecución nocturna autónoma end-to-end)  
> **Estado general:** **100 % COMPLETADO Y VALIDADO** — ambas tareas superaron 2 rondas de auditoría independiente y la validación cruzada final end-to-end (`@verifier`) sin defectos pendientes.  
> **Fuentes únicas respetadas:** [`INFORME_VIABILIDAD_Y_ROADMAP.md`](./INFORME_VIABILIDAD_Y_ROADMAP.md) y [`Simulador Espacial Realista en Godot.md`](./Simulador%20Espacial%20Realista%20en%20Godot.md) (incluyendo los 81 PNGs embebidos inspeccionados visualmente).

---

## 1. Resumen Ejecutivo para Leer a la Mañana

### Qué quedó 100 % terminado y validado
1. **Tarea 1 — Setup de Git/GitHub, Backlog Estructurado y Guía de Sprint 0 (`docs/backlog/` y `scripts/github/`):**
   - Repositorio Git local inicializado en rama `main` con `.gitignore` adaptado a Godot 4.7.2 `.NET`, C# (`net8.0`), Python 3.12 y datos crudos LRO LOLA.
   - Backlog completo y estructurado en JSON y Markdown: **64 issues** (`EE-001`..`EE-064`, **617 SP**), **30 labels**, **7 milestones** (`M0`–`M5`) y **4 campos personalizados** de GitHub Projects v2 (`Sprint`, `Prioridad`, `Estado`, `Estimación`).
   - Presupuesto calibrado bajo la estrategia **"Dos Productos"**: **Capítulo 1 / Producto 1.0 = `1.244 h`** (51 issues en Sprints 0–10, dentro del rango objetivo `1.000–1.500 h`); **Capítulo 2 / Base Lunar = `4.000 h`** (13 épicas congeladas post `Go/No-Go #3` en Sprints 11–16); **Gran Total = `5.244 h`**.
   - Guía paso a paso del **Sprint 0 (`124 h`)** calibrada a tu PC real (Ryzen 5 5500, 16 GB RAM, RTX 3050 6 GB, `.NET 10.0.401` ya presente), cubriendo instalación de `.NET 8.0 SDK` + `Godot 4.7.2 .NET`, la trampa de `_console.exe`, VS 2026 / VS Code (`csdevkit`), `ExploradorEspacial.sln`, leyes de escalado `1:5`, esquemas JSON v1 (`OrbitalState` vs `SurfaceState`), `ADR-001`..`ADR-006` y checklist de 10 puntos `Go/No-Go #1`.
   - Script `scripts/github/sync_to_github.ps1` 100 % idempotente y no destructivo para Windows PowerShell 5.1, con `0` errores de sintaxis AST y probado con `-DryRun` y fail-fast sin autenticación.
   - `GitHub CLI` (`gh version 2.106.1`) instalado silenciosamente en `C:\Program Files\GitHub CLI\gh.exe`.
2. **Tarea 2 — Web Técnica Estática de Definiciones y Fórmulas (`docs-web/`):**
   - Sitio estático **100 % offline** con apertura directa mediante doble clic (`file://`, sin CORS, sin `fetch()`, sin `type="module"`, sin CDNs externos) y compatible con servidor HTTP local.
   - **31 entradas técnicas** organizadas en **6 categorías**, **394 expresiones KaTeX** renderizadas con `0` errores y `20/20` fuentes `.woff2` locales empaquetadas (KaTeX v0.16.11).
   - **Tolerancia cero a inventos verificada:** **18 entradas 100 % verificadas** contra los documentos fuente y sus **81/81 PNGs** (74 fórmulas + 7 gráficos/diagramas), y **13 entradas con bloque `Pendiente:`** usando el texto literal exacto `Pendiente: sin información verificada sobre este concepto todavía, se agregará manualmente.`.
   - Probada en navegador real (**Microsoft Edge headless vía CDP**) tanto en `file://` como en `http://127.0.0.1` en escritorio (`1440×900`) y móvil (`390×844`): `0` errores de consola/red, `0` `.katex-error`, `0` desbordes horizontales, accesibilidad ARIA sincronizada y navegación por `#id` oculto vía `hashchange`.

### Estado exacto de Git y GitHub
- **Rama activa:** `main` (sin remoto `origin` configurado todavía).
- **Commits locales limpios en `main` (3 commits):**
  1. `6cf753b` — `chore: initialize repository with .gitignore and baseline architecture docs` (`.gitignore`, `INFORME_VIABILIDAD_Y_ROADMAP.md`, `Simulador Espacial Realista en Godot.md`).
  2. `8117b3f` — `docs(backlog): add structured backlog, Sprint 0 guide and GitHub sync script` (`docs/backlog/*`, `scripts/github/sync_to_github.ps1`).
  3. `e1fe007` — `fix(backlog): address all 8 review findings in sync_to_github.ps1 and Sprint 0 docs` (las 8 correcciones de auditoría).
- **Qué NO se subió aún a GitHub y por qué:** `gh auth status` devuelve exit code `1` (*"You are not logged into any GitHub hosts"*). Por regla estricta nocturna de **cero comandos interactivos**, no se ejecutó `gh auth login`, no se creó el repositorio remoto ni se empujó `main`.
- **Qué quedó listo en el workspace sin commitear:**
  - `docs-web/` (sitio web técnico completo de la Tarea 2, dejado fuera de Git deliberadamente por separación de responsabilidades, sin ignorarlo en `.gitignore` para que puedas versionarlo cuando quieras).
  - `Overnight.md` (este reporte).

### Comandos exactos en PowerShell para sincronizar GitHub esta mañana

Abrí **Windows PowerShell** en `C:\Users\Usuario\Desktop\Stuff\Proyectos\ExploradorEspacial` y ejecutá en orden:

```powershell
# 1. Asegurar gh CLI en PATH y autenticar UNA sola vez con permiso de GitHub Projects (interactivo)
$env:Path = "$env:Path;C:\Program Files\GitHub CLI"
gh auth login -s project
gh auth status

# 2. (Opcional pero recomendado) Simular sin modificar nada en GitHub
powershell -ExecutionPolicy Bypass -File .\scripts\github\sync_to_github.ps1 -DryRun

# 3. Crear repo privado en GitHub, subir main, crear 30 labels, 7 milestones, 64 issues y Project v2 vinculado
powershell -ExecutionPolicy Bypass -File .\scripts\github\sync_to_github.ps1 -Visibility private
```

*(Si preferís repositorio público, reemplazá `-Visibility private` por `-Visibility public`. Si querés crear el repo bajo una organización, agregá `-Owner TuOrg`.)*

**Si además querés commitear y subir `docs-web/` y `Overnight.md` a `main`:**

```powershell
git add docs-web Overnight.md
git commit -m "docs(web): add offline technical reference web app and overnight report"
git push origin main
```

### Cómo abrir la web técnica local (`docs-web/`)
- **Opción A — Doble clic directo (sin servidor ni internet):** abrí `C:\Users\Usuario\Desktop\Stuff\Proyectos\ExploradorEspacial\docs-web\index.html` con doble clic en el Explorador de Windows.
- **Opción B — Servidor HTTP local:**
  ```powershell
  python -m http.server 8080 --directory docs-web
  ```
  Luego abrí `http://localhost:8080` en tu navegador.

---

## 2. Tarea 1 en Detalle — Setup GitHub + Backlog Completo + Sprint 0 (`@backlog` + `@reviewer-backlog`)

### Qué se construyó (archivo por archivo)

| Archivo | Tamaño / Métrica | Contenido clave |
| :--- | :---: | :--- |
| [`.gitignore`](./.gitignore) | 86 líneas | Reglas para Godot 4.7.2 `.NET` (`.godot/`, `*.import.tmp`), `.NET`/MSBuild (`bin/`, `obj/`, `*.nettrace`), VS/VS Code, Python `.venv/`, raw DEM LOLA (`tools/raw_data/`), temporales 3D/audio y OS. No ignora `docs-web/`. |
| [`docs/backlog/backlog.json`](./docs/backlog/backlog.json) | 1.321 líneas | Fuente de verdad estructurada: `30 labels`, `7 milestones` (`M0`–`M5`), `4 campos Project v2`, `64 issues` (`EE-001`..`EE-064`, `617 SP`, 3+ criterios verificables c/u, `0` ciclos de dependencia). |
| [`docs/backlog/SPRINT_0_DETALLADO.md`](./docs/backlog/SPRINT_0_DETALLADO.md) | 510 líneas | Guía operativa ejecutable de Fase 0 (`124 h`, `EE-001`..`EE-010`) calibrada al hardware/software real auditado, setup `.NET 8.0` + `Godot 4.7.2`, VS 2026 / VS Code (`tasks.json` + `launch.json`), `ExploradorEspacial.sln`, leyes `1:5`, JSON v1 (`OrbitalState` vs `SurfaceState`), `ADR-001`..`ADR-006`, grafo Mermaid y checklist de 10 puntos `Go/No-Go #1`. |
| [`docs/backlog/BACKLOG_COMPLETO.md`](./docs/backlog/BACKLOG_COMPLETO.md) | 201 líneas | Desglose por sprints (`Sprint 0`..`Sprint 16`) y milestones con paridad `64/64` contra `backlog.json`, calendario realista *part-time* (~11 h/sem) y *full-time* (~35 h/sem), grafo de gates y criterios de salida. |
| [`docs/backlog/README.md`](./docs/backlog/README.md) | 88 líneas | Índice de documentos, taxonomía de las `30 labels`, esquema de GitHub Projects v2 y guía paso a paso de sincronización (incluyendo comportamiento no destructivo de `Estado` y `-ResetStatus`). |
| [`scripts/github/sync_to_github.ps1`](./scripts/github/sync_to_github.ps1) | ~755 líneas (UTF-8 BOM) | Script idempotente para PowerShell 5.1: valida `gh` y scope `project` exacto, crea repo respetando `-Owner` y `-Visibility`, sincroniza labels/milestones/issues (`[EE-XXX]`), crea y vincula Project v2 (`gh project link`), configura los 4 campos y hace `git push -u origin main`. |

### Distribución verificada de horas y milestones

| Milestone | Alcance | Sprints | Issues | Horas |
| :--- | :--- | :---: | :---: | :---: |
| `M0` | Fase 0: Fundamentos, `SimCore net8.0` y `Go/No-Go #1` | Sprint 0 | 10 (`EE-001`..`EE-010`) | **124 h** |
| `M1A` | Fase 1A: Vertical Slice Tierra → Luna Procedural | Sprints 1–4 | 16 (`EE-011`..`EE-026`) | **376 h** |
| `M1B` | Fase 1B: Polo Sur Lunar Real (LRO LOLA + Horizon-Map) | Sprint 5 | 5 (`EE-027`..`EE-031`) | **124 h** |
| `M2` | Fase 2: VAB 15 Piezas, Materiales Core y Producto 1.0 | Sprints 6–10 | 20 (`EE-032`..`EE-051`) | **620 h** |
| **Subtotal Cap. 1** | **Producto 1.0 (Ascenso Directo + Economía)** | **Sprints 0–10** | **51 issues** | **1.244 h** |
| `M3` | Cap. 2 / Fase 3: Docking, EVA, Propulsión Avanzada y Ensayos | Sprints 11–12 | 5 (`EE-052`..`EE-056`) | 1.100 h |
| `M4` | Cap. 2 / Fase 4: Base Lunar, Energía, Radiación y ECLSS | Sprints 13–14 | 4 (`EE-057`..`EE-060`) | 1.400 h |
| `M5` | Cap. 2 / Fase 5: Rovers, Terramecánica, ISRU y Puerto Espacial | Sprints 15–16 | 4 (`EE-061`..`EE-064`) | 1.500 h |
| **Subtotal Cap. 2** | **Expansión Post-1.0 (congelada hasta `Go/No-Go #3`)** | **Sprints 11–16** | **13 épicas** | **4.000 h** |
| **Gran Total** | **Visión Completa** | **Sprints 0–16** | **64 issues (617 SP)** | **5.244 h** |

### Cómo se construyó y validó
- Se tradujeron las 9 grietas técnicas del informe de viabilidad (`Carbon-High`) en criterios de aceptación verificables desde Sprint 0 (calibración `1:5`, `ConcavePolygonShape3D` sin *skirts*, `Variables Universales` + Brent sin *tunneling* a `100.000×`, `OrbitalState` vs `SurfaceState`, pivote Jolt + `max_linear_velocity = 5000`, `crossflow 360°`/newtoniana/oclusión, `Horizon-Map` 8 acimuts, Viewport Único Reverse-Z y perfilado GC).
- Se validó con parser AST de PowerShell 5.1 (`Parser::ParseFile`), pruebas `-DryRun` (default y con `-Owner`/`-Visibility public`/`-ResetStatus`), prueba fail-fast sin autenticación, validación JSON/paridad en Python y verificación de flags contra la ayuda real de `gh 2.106.1`.

### Decisiones técnicas y de producto tomadas (y por qué)
- **Presupuesto Cap. 1 = `1.244 h` (centrado en `1.000–1.500 h`):** Permite apuntar a un Producto 1.0 jugable y publicable (Ascenso Directo Tierra–Luna–Tierra + Polo Sur LOLA + VAB 15 piezas) sin quedar atrapado en el alcance de `4.000 h` del Capítulo 2.
- **UTF-8 BOM en `sync_to_github.ps1` + `$OutputEncoding` UTF-8 sin BOM + `--body-file` UTF-8:** Evita corrupción de acentos y símbolos matemáticos (`Estimación`, `Δv`, `—`) bajo el codepage Windows-1252 por defecto de PowerShell 5.1.
- **`gh label list` y `gh issue list --state all` + matching por prefijo `[EE-XXX]`:** Evita arrays JSON concatenados inválidos de `gh api --paginate`, excluye Pull Requests automáticamente y garantiza idempotencia real al re-ejecutar.
- **No sobrescribir `Estado` en re-ejecuciones por defecto (y ofrecer `-ResetStatus`):** Protege el flujo Kanban real para no devolver a `Backlog`/`Ready` tarjetas que ya moviste a `In Progress`, `In Review` o `Done`.
- **No ignorar `docs-web/` en `.gitignore`:** Se dejó excluido únicamente por `git add` selectivo para que puedas versionar la web técnica en el futuro sin conflictos con `.gitignore`.

### Ciclo de revisión independiente (`@reviewer-backlog`: 2 rondas, 8 defectos detectados y resueltos)
- **Ronda 1:** Auditoría de todos los archivos y subcomandos `gh 2.106.1` detectó **8 defectos concretos**:
  1. Posible `PropertyNotFoundException` bajo `Set-StrictMode` al iterar `DraftIssue` sin `content.url` en `gh project item-list`.
  2. Idempotencia destructiva sobrescribiendo el campo `Estado` de tarjetas ya existentes en Project v2.
  3. Falso positivo del regex `(?i)\bproject\b` matcheando `read:project` al validar scopes de `gh auth status`.
  4. Parámetro `-Owner` ignorado al invocar `gh repo create` (pasaba `$repoName` en vez de `$repoFullName`).
  5. Faltaba vincular el Project v2 a la pestaña *Projects* del repositorio (`gh project link`) y faltaba `--limit 100` en `gh project field-list`.
  6. Robustez PowerShell 5.1: faltaba `$OutputEncoding` UTF-8 sin BOM, null-guard en `$urlMatch.Trim()`, `CultureInfo::InvariantCulture` para `--number` (evitando coma decimal en locale ES) y sacar `$numberFieldDef` fuera del `foreach`.
  7. En `SPRINT_0_DETALLADO.md`: mención incorrecta `*(o 351 km estilo Droo)*` en radio lunar y falta del snippet `.vscode/tasks.json` requerido por `preLaunchTask: "build-godot-game"`.
  8. En `backlog.json` (`EE-010`): desalineación menor entre "5 criterios de salida de Fase 0" y su desglose en los 10 puntos verificables de `SPRINT_0_DETALLADO.md` sección 8.
- **Ronda 2 (commit `e1fe007`):** Todas las 8 correcciones fueron verificadas sobre diff y ejecución real (`APPROVED`).

---

## 3. Tarea 2 en Detalle — Web Técnica de Definiciones y Fórmulas (`@web-docs` en Gemini 4 Neon XHigh + `@reviewer-web`)

### Qué se construyó (archivo por archivo)

| Archivo / Carpeta | Métrica | Contenido clave |
| :--- | :---: | :--- |
| [`docs-web/index.html`](./docs-web/index.html) | 189 líneas | HTML5 semántico con favicon SVG inline (0 errores 404), scripts clásicos locales (sin `type="module"` ni `fetch()`), KPIs vivos y atributos ARIA completos. |
| [`docs-web/css/styles.css`](./docs-web/css/styles.css) | Tema dual responsive | Estética oscura aeroespacial de alto contraste + modo claro alternable, drawer móvil, layout de 2 filas en `<= 640 px` (`296 px` útiles en buscador), estilos dedicados para KaTeX, tablas, bloques `Pendiente:` y impresión limpia. |
| [`docs-web/js/app.js`](./docs-web/js/app.js) | Lógica interactiva | Buscador en tiempo real (`/` y `Esc`), filtros combinables (estado, capítulo, categoría), índice lateral vivo, renderizado KaTeX, copiado de LaTeX y enlaces `#id` (con fallback para `file://`), manejo de `hashchange` para revelar tarjetas ocultas y persistencia segura de tema. |
| [`docs-web/data/entries.js`](./docs-web/data/entries.js) | 1.402 líneas | Catálogo completo en `window.EXPLORADOR_DOCS`: **31 entradas** en **6 categorías**, **394 expresiones LaTeX**, **18 entradas verificadas** + **13 entradas con bloque `Pendiente:`** (13 bloques exactos). |
| [`docs-web/vendor/katex/`](./docs-web/vendor/katex/) | KaTeX v0.16.11 local | `katex.min.css`, `katex.min.js`, `contrib/auto-render.min.js` y **20 fuentes `.woff2`** locales (100 % offline). |
| [`docs-web/README.md`](./docs-web/README.md) | 113 líneas | Guía de apertura (`file://` y `python -m http.server`), estructura, plantilla para añadir entradas y procedimiento para completar bloques `Pendiente:`. |

### Cobertura del catálogo (`31 entradas`, `6 categorías`)
- **Arquitectura, Precisión y Terreno (6):** ULP `float32`/`float64`, Origen Flotante *Krakensbane* + 2 modos físicos, RigidBody compuesto, Cubo Esferificado + LOD + `ConcavePolygonShape3D`, Dispersión de Rayleigh/ray-marching *(Pendiente)*, *Horizon-Map* 8 acimuts + LRO LOLA *(Pendiente)*.
- **Propulsión, Tsiolkovski y Etapas (6):** Ecuación de Tsiolkovski y escalonamiento, Teorema de Steiner / CoM dinámico, Empuje / $I_{sp}$ / De Laval / Summerfield, TWR y quemado centrado *(Pendiente)*, Criogenia / *boil-off* / cono de sombra *(Pendiente)*, Ciclos de motores y propelentes.
- **Atmósfera, Aerodinámica y Reentrada (6):** U.S. Standard Atmosphere 1976, Max-Q y arrastre transónico *(Pendiente)*, Estabilidad de Barrowman *(Pendiente)*, Reentrada *crossflow* 360° / newtoniana / oclusión *(Pendiente)*, Control de actitud TVC / RCS / PID *(Pendiente)*, Calentamiento convectivo **Sutton-Graves**.
- **Mecánica Orbital, Integración y Escala (6):** Cónicas parcheadas y SOI de Laplace, Vis-Viva y presupuesto $\Delta v$ Tierra–Luna, Ecuación de Kepler (elíptica e hiperbólica), **Variables Universales y Stumpff** *(Pendiente)*, Integradores orbitales RK4 / RK45 / Yoshida *(Pendiente)*, **Leyes de Escalado `1:5`** (`SimRulesConfig`).
- **Materiales Estructurales y TPS (2):** Aleaciones criogénicas y "trampa del titanio", Sistemas TPS (`LI-900` → `Avcoat` → `PICA-X`).
- **Entorno Lunar, ISRU y Soporte Vital (5):** Regolito y terramecánica *(Pendiente)*, Extremos térmicos y PSR, Radiación GCR/SPE y energía nuclear/solar *(Pendiente)*, Cadenas ISRU (Ilmenita, carbotérmica, FFC-Cambridge, MOE) *(Pendiente)*, Soporte vital cerrado ECLSS (BVAD).

### Cómo se garantizó tolerancia cero a inventos y modo 100 % offline
- Se decodificaron e inspeccionaron visualmente **los 81/81 PNGs embebidos** de `Simulador Espacial Realista en Godot.md` (**74 PNGs de fórmulas/símbolos** `[image3]`..`[image81]` + **7 diagramas/gráficos** `[image1, 2, 32, 68, 69, 72, 77]`), cruzándolos con `INFORME_VIABILIDAD_Y_ROADMAP.md`.
- Todo concepto citado en las fuentes sin ecuación explícita (por ejemplo Stumpff, Barrowman por pieza, *crossflow* 360°, curva $C_D(M)$, ecuación térmica de *boil-off*, terramecánica Bekker) quedó sin fórmulas inventadas y marcado con el bloque literal `Pendiente: sin información verificada sobre este concepto todavía, se agregará manualmente.`.
- Datos expuestos en `window.EXPLORADOR_DOCS` mediante `<script src="data/entries.js">` + KaTeX v0.16.11 y sus 20 `.woff2` locales + `0` URLs externas o CDNs → funciona idéntico abriendo `index.html` directo por `file://` que servido por HTTP.

### Decisiones técnicas, visuales y de UX tomadas (y por qué)
- **Separación visual en 3 capas por tarjeta (Definición/Fórmulas → bloque `Pendiente:` en ámbar → «Bajada a tierra»):** Permite distinguir de inmediato qué está verificado, qué requiere completado manual y qué impacto concreto tiene en `SimCore` y Godot 4.7.2.
- **Filtro por capítulo (`Cap. 1 (1.0)` vs `Cap. 2 (Lunar)`):** Alineado con la estrategia "Dos Productos" para aislar rápidamente la física necesaria en el Producto 1.0 (26 entradas aplicables a Cap. 1) de las 5 exclusivas de Base Lunar.
- **Sin `fetch()` ni módulos ES:** Elimina errores de política CORS del navegador cuando abrís `docs-web/index.html` con doble clic en Windows.
- **Favicon SVG inline (`data:image/svg+xml`):** Elimina el clásico 404 de `/favicon.ico` al servir por `http.server`.

### Ciclo de revisión independiente (`@reviewer-web`: 2 rondas, 5 defectos detectados y resueltos)
- **Ronda 1:** Auditoría línea por línea de las 31 entradas contra las fuentes y 81 PNGs + pruebas E2E en Edge headless detectó **5 defectos concretos**:
  1. Imprecisión factual en `sistemas-tps` (`grounded`): decía que PICA-X reduce a la mitad el peso del módulo de retorno completo; corregido para precisar que reduce a casi la mitad la **densidad del escudo térmico** (`0,50` → `0,25–0,27 g/cm³`).
  2. Buscador móvil inutilizable en `390 px` (`2 px` útiles de escritura por `padding: 0 76px 0 38px`); corregido con topbar en 2 filas (`296 px` útiles, `.search-wrap` al 100 %, `.brand-title` sin truncar).
  3. Scrollbars verticales espurias en `.symbol-chip` en 6 tarjetas con fracciones/raíces; corregido con `overflow-y: hidden`, `padding: 6px 12px` y `line-height: 1.45` (`0/31` incidencias).
  4. Faltaba listener `hashchange` para revelar tarjetas ocultas por filtros al cambiar el `#id` en la URL; corregido con `handleHashNavigation` + guarda anti-bucle.
  5. Accesibilidad ARIA incompleta; añadidos y sincronizados `aria-controls="sidebar"` / `aria-expanded` en `#menu-toggle` y `aria-pressed` en `#theme-toggle` y todos los botones de filtro.
- **Ronda 2:** Re-verificación completa en Edge headless (`file://` y `http://`) y Node KaTeX estricto: `0` defectos pendientes (`APPROVED`).

---

## 4. Validación Final Integrada (`@verifier`) y Checklist de Arranque para la Mañana

### Matriz de verificación independiente ejecutada por `@verifier`

| Área / Prueba | Comando / Método ejecutado | Resultado real medido | Estado |
| :--- | :--- | :--- | :---: |
| **AST PowerShell 5.1 (`sync_to_github.ps1`)** | `[System.Management.Automation.Language.Parser]::ParseFile` + chequeo BOM | `AST_PARSE_ERRORS = 0`, `HAS_UTF8_BOM = True` | ✅ |
| **Simulación `-DryRun` (default y custom)** | `sync_to_github.ps1 -DryRun` y `-DryRun -Visibility public -Owner TestOrg -ResetStatus` | Exit `0` en ambos; respeta `-Owner`, `gh project link`, `Estado` no destructivo y `-ResetStatus` | ✅ |
| **Fail-fast sin autenticación** | `sync_to_github.ps1` sin `-DryRun` con `gh` en PATH | Exit `1` inmediato indicando `gh auth login -s project` (sin colgarse) | ✅ |
| **Integridad `backlog.json` + paridad** | Script Python sobre `backlog.json` y `BACKLOG_COMPLETO.md` | `30` labels (0 sin usar, 0 colores/longitudes inválidas), `7` milestones, `4` campos Project, `64/64` issues (`0` ciclos, `0` con `< 3` criterios), Cap. 1 = `1.244 h`, Cap. 2 = `4.000 h`, Total = `5.244 h` (`617 SP`), paridad `64/64` | ✅ |
| **Git local y `gh` CLI** | `git status --short`, `git log --stat -n 5`, `gh --version`, `gh auth status` | `3` commits limpios en `main` (`6cf753b`, `8117b3f`, `e1fe007`); solo `?? docs-web/` (+ `Overnight.md`) sin commitear; `gh 2.106.1` instalado, sin sesión interactiva (`exit 1`) | ✅ |
| **Esquema `entries.js` + KaTeX estricto (Node v26)** | `katex.renderToString` (`throwOnError: true`, `strict` callback) + escaneo offline | `31` entradas, `6` categorías, `394/394` fórmulas (`0` errores, `0` warnings), `18` verificadas + `13` con `Pendiente:` verbatim exacto, `0` enlaces rotos, `20/20` `.woff2`, `0` URLs externas | ✅ |
| **E2E Edge headless en `file://`** | CDP sobre `file:///.../docs-web/index.html` (`1440×900` y `390×844`) | `31` tarjetas, `394` `.katex`, `0` `.katex-error`, `20` fuentes cargadas, `0` errores/warnings de consola, `0` excepciones, `0` fallos de red, `overflowX: false` (desktop y móvil `usableW: 296 px`), `0` `.symbol-chip` con scroll vertical, ARIA 100 %, filtros/búsqueda/`hashchange` `#sutton-graves` OK | ✅ |
| **E2E Edge headless en `http://127.0.0.1`** | CDP contra servidor HTTP temporal (cerrado en `finally`) | Resultados idénticos (`31` tarjetas, `394` `.katex`, `0` `.katex-error`, `0` HTTP ≥ 400, `0` errores de consola/red, desktop y móvil OK) | ✅ |

### Alineación cruzada verificada entre Tarea 1 (`docs/backlog/`) y Tarea 2 (`docs-web/`)
Confirmada consistencia total sin contradicciones en todos los ejes arquitectónicos y numéricos:
- **Stack y módulos:** `SimCore` (`net8.0`), `Godot 4.7.2 .NET`, `Jolt Physics` (`max_linear_velocity = 5000`), `Krakensbane` (solo 2 modos físicos: `Jolt Local + Krakensbane` ↔ `On-Rails`), `OrbitalState` vs `SurfaceState`.
- **Física orbital y reentrada:** `Variables Universales` (Stumpff) sin `NaN` en $e = 0{,}7 / 1{,}0 / 1{,}4$, `Sutton-Graves` con escalado $S^{1{,}5} = 11{,}18\times$ en `1:5` (`LI-900` falla, `Avcoat`/`PICA-X` sobrevive), `Al-Li 2195` + Hydrolox.
- **Escalado `1:5` y terreno:** Radio terrestre `1.274,2 km` / lunar `347,5 km` (con referencia comparativa correcta de Juno/Droo en tabla de escalas), compresión atmosférica `0,78×`, `ConcavePolygonShape3D` (`< 3 km`, `ThreadPool`, 1/frame, sin *skirts*) y `Horizon-Map` de 8 acimuts sobre DEM NASA LRO LOLA.
- **Roadmap:** División idéntica entre **Capítulo 1 (Producto 1.0)** y **Capítulo 2 (Base Lunar / Post-1.0)** en ambos entregables.

### Checklist de arranque para la mañana (< 5 minutos)
1. **Abrir la web técnica (10 s):** doble clic en [`docs-web/index.html`](./docs-web/index.html) y recorré las categorías o filtrá por `Con pendiente` (13 entradas) para ver qué fórmulas conviene completar cuando avances.
2. **Autenticar `gh` con scope `project` (1 min):**
   ```powershell
   $env:Path = "$env:Path;C:\Program Files\GitHub CLI"
   gh auth login -s project
   ```
3. **Sincronizar GitHub Repo + Issues + Milestones + Project v2 (1–2 min):**
   ```powershell
   powershell -ExecutionPolicy Bypass -File .\scripts\github\sync_to_github.ps1 -DryRun
   powershell -ExecutionPolicy Bypass -File .\scripts\github\sync_to_github.ps1 -Visibility private
   ```
4. **Decidir si versionás `docs-web/` y `Overnight.md` (30 s):**
   ```powershell
   git add docs-web Overnight.md
   git commit -m "docs(web): add offline technical reference web app and overnight report"
   git push origin main
   ```
5. **Arrancar Sprint 0 (`EE-001`):** abrí [`docs/backlog/SPRINT_0_DETALLADO.md`](./docs/backlog/SPRINT_0_DETALLADO.md) en la Sección 2 para instalar `.NET 8.0 SDK` (`winget install --id Microsoft.DotNet.SDK.8`) y `Godot_v4.7.2-stable_mono_win64.zip` y validar tu primer breakpoint C#.
