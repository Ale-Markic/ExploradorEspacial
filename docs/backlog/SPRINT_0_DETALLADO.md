# Sprint 0 Detallado — Fase 0: Entorno, Arquitectura 100 % C#, `SimCore` (`net8.0`), Calibración 1:5 y `Go/No-Go #1`

> **Proyecto:** Explorador Espacial  
> **Épica:** `EP-01` — Cimientos de Ingeniería, `SimCore` `net8.0` y Calibración Física 1:5  
> **Features incluidas:** `FEAT-01` (Entorno y Solución), `FEAT-02` (`SimCore` 1:1 y 1:5), `FEAT-03` (Persistencia, Vertical Slice, QA y `Go/No-Go #1`)  
> **Milestone:** `M0 — Fase 0: Fundamentos, SimCore net8.0 y Go/No-Go #1`  
> **Estimación planificada:** **134 h** *(rango del informe: 100–150 h; incluye **10 h de QA explícita** `QA-001` — ~2,8 meses part-time neto a 11 h/sem, o ~3,8 semanas full-time)*  
> **Ítems incluidos (11 `P0`, estado `Ready`):** `TECH-001`..`TECH-007`, `SPIKE-001`, `US-001`, `QA-001`, `GATE-01`  
> **Estándares de calidad aplicables:** Ver **DoR**, **DoD** y política de QA en [`DOR_Y_DOD.md`](./DOR_Y_DOD.md).  
> **Regla de oro del Sprint 0:** **Cero arte 3D, cero VAB, cero LOLA y cero Base Lunar.** En el Sprint 0 demostramos con matemática verificada (`dotnet test`), QA formal (`QA-001`) y un cohete caja en Godot 4.7.2 que las ecuaciones 1:1 y 1:5, el propagador orbital, Jolt Physics y *Krakensbane* son sólidos como una roca antes de invertir 1.000+ horas en el juego.

---

## 1. Diagnóstico Real de la PC de Desarrollo (Estado Verificado)

Este Sprint 0 está calibrado específicamente para el hardware y software ya auditados en esta PC:

| Componente / Herramienta | Estado actual en esta PC | Acción requerida en Sprint 0 |
| :--- | :--- | :--- |
| **Sistema Operativo** | Windows 11 Pro 64-bit (build 26300) | Ninguna — óptimo para Godot 4.7.2 .NET y Vulkan. |
| **CPU** | AMD Ryzen 5 5500 (6C / 12T) | Ninguna — sobrado para C# + física 64-bit. No compilar Godot en C++. |
| **RAM** | **16 GB** (15,79 GB útiles) | **Disciplina de memoria:** cerrar navegador pesado/Blender al depurar VS 2026 + Godot. |
| **GPU** | NVIDIA RTX 3050 (**6 GB VRAM**, Driver 610.88, Vulkan 1.4.341) | Mantener techo de VRAM; usar Viewport Único Reverse-Z primero. |
| **Disco `C:`** | 149,6 GB libres de 930,5 GB | El stack de Sprint 0 ocupa **< 3 GB**. |
| **Git + Git LFS** | Git `2.55.0.windows.5` + Git LFS `3.7.1` ✅ | Configurar `.gitattributes` al inicializar la solución (`TECH-002`). |
| **GitHub CLI (`gh`)** | `gh 2.106.1` instalado en `C:\Program Files\GitHub CLI\gh.exe` ✅ | Autenticar 1 vez en la mañana con `gh auth login -s project` y correr `sync_to_github.ps1`. |
| **`.NET SDK`** | `.NET 10.0.401` instalado ✅ *(falta runtime/SDK 8.0)* | **Instalar `.NET 8.0 SDK (LTS)`** (obligatorio para `hostfxr` de Godot 4.7.2). |
| **Godot Engine** | Pendiente ❌ | **Descargar y descomprimir `Godot_v4.7.2-stable_mono_win64.zip`**. |
| **IDE C#** | Visual Studio Community 2026 (`18.10.3`) ✅, VS 2022 (`17.14.41`) ✅, VS Code (`1.148.0`) ✅ | Elegir **VS 2026 (recomendado por Diagnostic Tools GC)** o **VS Code + `ms-dotnettools.csdevkit`**. |
| **Python + Winget** | Python `3.12.10` ✅ + Winget ✅ | Python se usará recién en Fase 1B (`tools/.venv` para LOLA/Horizon-Map). |

---

## 2. Guía Paso a Paso de Instalación y Setup (Día 1 — ~2 horas)

> **Shell de referencia:** Windows PowerShell 5.1 (los comandos abajo están escritos sin operadores bash `&&`/`||`).

### Paso 2.1 — Instalar `.NET 8.0 SDK (LTS)` (`TECH-001`)

Godot 4.7.2 `.NET` carga el host `.NET 8.0` (`hostfxr`). Aunque esta PC ya tiene `.NET 10.0.401`, ambos SDKs conviven limpiamente lado a lado:

```powershell
winget install --id Microsoft.DotNet.SDK.8 --accept-package-agreements --accept-source-agreements
```

Abrí una nueva terminal PowerShell y verificá que aparezcan **ambos** SDKs:

```powershell
dotnet --list-sdks
```

**Salida esperada:**
```text
8.0.xxx [C:\Program Files\dotnet\sdk]
10.0.401 [C:\Program Files\dotnet\sdk]
```

*(Nota de migración futura: cuando se publique **`Godot 4.8.1-stable`** con `.NET 10` nativo y `Trail3D`, bastará con cambiar `<TargetFramework>net8.0</TargetFramework>` a `net10.0` en `SimCore.csproj`, `SimCore.Tests.csproj` y `GodotGame.csproj`.)*

### Paso 2.2 — Instalar Godot 4.7.2 Edición `.NET` (`TECH-001`)

1. Descargá **`Godot_v4.7.2-stable_mono_win64.zip`** desde `https://godotengine.org/download/windows/`.
2. Descomprimilo en una ruta corta sin espacios ni acentos:
   ```text
   C:\Dev\Godot\Godot_v4.7.2-stable_mono_win64\
   ```
3. Verificá que dentro existan ambos ejecutables y la carpeta `GodotSharp`:
   ```powershell
   Get-ChildItem "C:\Dev\Godot\Godot_v4.7.2-stable_mono_win64"
   ```

> [!CAUTION]
> **⚠️ TRAMPA CLÁSICA DE WINDOWS (`_console.exe`):**  
> El `.zip` de Godot trae **dos** ejecutables:
> - `Godot_v4.7.2-stable_mono_win64.exe` ← **USAR SIEMPRE ESTE PARA DEBUGGING**
> - `Godot_v4.7.2-stable_mono_win64_console.exe` ← **NUNCA APUNTAR EL DEBUGGER AQUÍ**
>
> El ejecutable `_console.exe` es un *wrapper* que lanza el proceso real de Godot como hijo. Si tu IDE apunta a `_console.exe`, el debugger se adjunta al *wrapper* y **ningún breakpoint C# va a frenar jamás**.

### Paso 2.3 — Configurar IDE y Debugging C# (`TECH-001`)

Elegí **una sola opción** principal:

#### Opción A (Recomendada en esta PC): Visual Studio Community 2026 (`18.10.3`)
- **Por qué conviene aquí:** Ya está instalado, consume menos RAM de interfaz que VS 2022 y trae **Diagnostic Tools nativos para perfilar el *heap* GC y CPU de .NET** (algo que el profiler interno de Godot **no puede ver**).
- **Verificación de workload:** Abrí *Visual Studio Installer* → *Modificar* sobre VS Community 2026 → confirmá marcado **Desarrollo de escritorio de .NET**.
- **Perfil de lanzamiento (`src/GodotGame/Properties/launchSettings.json`):**
  ```json
  {
    "profiles": {
      "Godot 4.7.2 (.NET)": {
        "commandName": "Executable",
        "executablePath": "C:\\Dev\\Godot\\Godot_v4.7.2-stable_mono_win64\\Godot_v4.7.2-stable_mono_win64.exe",
        "commandLineArgs": "--path . --verbose",
        "workingDirectory": "$(ProjectDir)",
        "nativeDebugging": false
      }
    }
  }
  ```
- **En el editor de Godot:** `Editor → Editor Settings → Dotnet → Editor → External Editor` → seleccioná **Visual Studio**.

#### Opción B (Alternativa ultra-liviana para cuidar 16 GB RAM): VS Code (`1.148.0`) + `C# Dev Kit`
1. Instalá **únicamente** las extensiones compatibles con Godot 4 `.NET`:
   ```powershell
   code --install-extension ms-dotnettools.csdevkit
   code --install-extension woberg.godot-dotnet-tools
   ```
   > [!WARNING]
   > **❌ PROHIBIDO instalar `neikeq.godot-csharp-vscode`:** es una extensión obsoleta de **Godot 3.x (Mono)** que rompe compilación y debugging en Godot 4 `.NET`.
2. Creá `.vscode/tasks.json` (compila `GodotGame` con `dotnet build` antes de depurar):
   ```json
   {
     "version": "2.0.0",
     "tasks": [
       {
         "label": "build-godot-game",
         "command": "dotnet",
         "type": "process",
         "args": [
           "build",
           "${workspaceFolder}/src/GodotGame/GodotGame.csproj"
         ],
         "problemMatcher": "$msCompile"
       }
     ]
   }
   ```
3. Creá `.vscode/launch.json` (tipo `coreclr`, apuntando al `.exe` GUI, nunca `_console.exe`):
   ```json
   {
     "version": "0.2.0",
     "configurations": [
       {
         "name": "Debug GodotGame (Godot 4.7.2 .NET)",
         "type": "coreclr",
         "request": "launch",
         "preLaunchTask": "build-godot-game",
         "program": "C:\\Dev\\Godot\\Godot_v4.7.2-stable_mono_win64\\Godot_v4.7.2-stable_mono_win64.exe",
         "args": ["--path", "${workspaceFolder}/src/GodotGame", "--verbose"],
         "cwd": "${workspaceFolder}/src/GodotGame",
         "console": "internalConsole",
         "stopAtEntry": false
       }
     ]
   }
   ```

### Paso 2.4 — Verificación del Primer Breakpoint (`TECH-001`)
1. Creá una escena temporal `TestBoot.tscn` con un `Node` y script `TestBoot.cs`.
2. Colocá un breakpoint dentro de `public override void _Ready()`.
3. Lanzá desde VS 2026 (`F5`) o VS Code (`F5`).
4. **Criterio de éxito:** el debugger frena exactamente en la línea de `_Ready()`, permite inspeccionar variables locales y continuar sin crasheos.

### Paso 2.5 — Qué NO Instalar en Sprint 0 (Nivel 3 Prohibido)
- ❌ `neikeq.godot-csharp-vscode` (rompe Godot 4 `.NET`).
- ❌ `SCons`, `godot-cpp`, `CMake`, `Ninja`, `Zylann/godot_voxel` (cero compilación C++ del motor).
- ❌ `QGIS_LTR` (3+ GB innecesarios; en Fase 1B se usa Python 3.12 + `rasterio/pyproj/numpy/scipy`).
- ❌ `Docker` (consume RAM preciosa en una PC de 16 GB).
- ❌ `Blender` / `Krita` / `RenderDoc` todavía no hacen falta en Sprint 0 (RenderDoc entra en Fase 1A; Blender/Krita/Audacity en Fase 2).

---

## 3. Inicialización de la Solución `ExploradorEspacial.sln` (`TECH-002`)

### 3.1 Estructura de carpetas objetivo

```text
ExploradorEspacial/
├── ExploradorEspacial.sln
├── .gitignore                        # Ya creado y commiteado
├── .gitattributes                    # A crear en TECH-002 (Git LFS)
├── src/
│   ├── SimCore/                      # Class Library C# pura (<TargetFramework>net8.0</TargetFramework>)
│   │   ├── SimCore.csproj            # CERO dependencias de Godot
│   │   ├── Math/                     # Vector3D (struct readonly double), QuaternionD, Constants
│   │   ├── Config/                   # SimRulesConfig (1:5 calibrado vs 1:1 realista)
│   │   ├── Atmosphere/               # Atmosphere1976 (7 capas + compresión 0,78x)
│   │   ├── Propulsion/               # RocketMassSteiner, DeLavalSummerfield, TsiolkovskiCalc
│   │   ├── Thermal/                  # SuttonGravesScaled (S^1,5)
│   │   ├── Orbital/                  # UniversalKeplerPropagator (Stumpff), SoiDetectorBrent
│   │   └── Persistence/              # SaveGameV1, OrbitalState, SurfaceState, CraftDefinitionV1
│   ├── SimCore.Tests/                # xUnit (<TargetFramework>net8.0</TargetFramework>, < 1 s en CLI)
│   │   ├── SimCore.Tests.csproj
│   │   ├── Atmosphere1976Tests.cs
│   │   ├── RocketMassSteinerTests.cs
│   │   ├── ScalingLaws1To5Tests.cs
│   │   ├── SuttonGravesTests.cs
│   │   ├── UniversalKeplerAndSoiTests.cs
│   │   └── PersistenceV1Tests.cs
│   └── GodotGame/                    # Proyecto Godot 4.7.2 .NET (100% C#, net8.0)
│       ├── project.godot             # Jolt Physics + max_linear_velocity = 5000
│       ├── GodotGame.csproj          # <ProjectReference Include="..\SimCore\SimCore.csproj" />
│       ├── Core/                     # KrakensbaneManager, VesselPhysicsController, JoltPivotTest
│       ├── Scenes/                   # VerticalSlice2Stage.tscn, JoltPivotValidation.tscn
│       └── Data/                     # rules_1to5.json, rules_1to1.json, rocket_box_2stage.json
├── tools/                            # Vacío en Sprint 0 (Pipeline LOLA en Fase 1B)
└── docs/
    ├── adr/                          # ADR-001 .. ADR-006
    └── backlog/                      # Este backlog y SPRINT_0_DETALLADO.md
```

### 3.2 Comandos exactos de creación (PowerShell 5.1)

```powershell
# 1. Crear carpetas base
New-Item -ItemType Directory -Force -Path src\SimCore, src\SimCore.Tests, src\GodotGame, tools, docs\adr | Out-Null

# 2. Crear solución y proyectos .NET 8.0 puros
dotnet new sln -n ExploradorEspacial
dotnet new classlib -n SimCore -o src\SimCore -f net8.0
dotnet new xunit -n SimCore.Tests -o src\SimCore.Tests -f net8.0

# 3. Vincular solución y referencias
dotnet sln ExploradorEspacial.sln add src\SimCore\SimCore.csproj
dotnet sln ExploradorEspacial.sln add src\SimCore.Tests\SimCore.Tests.csproj
dotnet add src\SimCore.Tests\SimCore.Tests.csproj reference src\SimCore\SimCore.csproj

# 4. Verificar compilación y ejecución xUnit (< 1 s)
dotnet build ExploradorEspacial.sln
dotnet test ExploradorEspacial.sln
```

Luego, desde el Project Manager de **Godot 4.7.2 (.NET)**:
1. Creá el proyecto `GodotGame` en `src\GodotGame\` seleccionando el renderizador **Forward+ (Vulkan)**.
2. Creá un script C# mínimo en `src\GodotGame\` para que Godot genere `GodotGame.csproj`.
3. En `src\GodotGame\GodotGame.csproj`, verificá `<TargetFramework>net8.0</TargetFramework>` y agregá la referencia a `SimCore`:
   ```xml
   <ItemGroup>
     <ProjectReference Include="..\SimCore\SimCore.csproj" />
   </ItemGroup>
   ```
4. Sumalo a la solución:
   ```powershell
   dotnet sln ExploradorEspacial.sln add src\GodotGame\GodotGame.csproj
   ```

### 3.3 Configuración obligatoria de `project.godot` (Jolt Physics)

Verificá estos parámetros exactos en `src\GodotGame\project.godot`:
- `physics/3d/physics_engine="Jolt Physics"` (predeterminado en Godot 4.7.2).
- `physics/jolt_physics_3d/limits/max_linear_velocity=5000.0` *(crítico: el valor por defecto `500.0` frena artificialmente etapas descartadas en vuelo supersónico)*.
- `physics/common/physics_ticks_per_second=60` *(paso fijo determinista para `_PhysicsProcess` / `_IntegrateForces`)*.

### 3.4 Configuración de Git LFS (`.gitattributes` en `TECH-002`)

```powershell
git lfs install
```

Contenido recomendado para `.gitattributes` al ejecutar `TECH-002`:
```gitattributes
*.glb filter=lfs diff=lfs merge=lfs -text
*.ktx2 filter=lfs diff=lfs merge=lfs -text
*.tif filter=lfs diff=lfs merge=lfs -text
*.tiff filter=lfs diff=lfs merge=lfs -text
*.wav filter=lfs diff=lfs merge=lfs -text
*.ogg filter=lfs diff=lfs merge=lfs -text
*.blend filter=lfs diff=lfs merge=lfs -text
```

---

## 4. Calibración de Leyes de Escalado 1:5 (`TECH-003`, `TECH-004`, `TECH-005`)

> **Por qué esto es el corazón del Sprint 0:** Si reducís la Tierra y la Luna a escala **1:5** ($R_T = 1.274\text{ km}$, $v_{\text{LEO}} \approx 3.406\text{ m/s}$) dejando intactas las propiedades 1:1 reales, el juego **colapsa físicamente**:
> 1. Un cohete de 1 sola etapa con tanques pesados de acero 301 ($\varepsilon = 0{,}12$) llega a órbita ($MR = 4{,}77 < 8{,}33$), matando las etapas múltiples, el Al-Li 2195 y el Hydrolox.
> 2. Sutton-Graves ($\dot{q} \propto v^3$) cae a $5^{-1{,}5} = 0{,}0894$ (**< 9 % del calor real**, ~16,6 W/cm²), matando a Avcoat y PICA-X.
> 3. Una atmósfera de 100 km sobre un radio de 1.274 km es una "atmósfera burbuja" (7,8 % del radio) que arruina el giro gravitatorio.

### Tabla de parámetros obligatorios en `SimRulesConfig`

| Parámetro físico | Modo `1:1 Realista` | Modo `1:5 Calibrado` (Por defecto) | Propósito de diseño |
| :--- | :---: | :---: | :--- |
| Factor de escala planetaria $S$ | `1,0` | **`5,0`** | Radios $R / S$, parámetro gravitatorio $\mu / S^2$, velocidades $v / \sqrt{S}$, gravedad superficial $g_0$ intacta (`9,81` / `1,625 m/s²`). |
| Radio terrestre $R_T$ / lunar $R_L$ | `6.371 km` / `1.737,4 km` | **`1.274,2 km`** / **`347,5 km`** | Ascenso ágil (~3–4 min) sin perder curvatura orbital. |
| Factor de altura atmosférica $k_{\text{atm}}$ | `1,00×` (tope `84,85 km` / `100 km`) | **`0,78×`** *(rango `0,75–0,80×`, tope `~66–75 km`)* | Elimina atmósfera burbuja y conserva un giro gravitatorio realista. |
| Penalización fracción estructural seca $k_\varepsilon$ | `1,00×` ($\varepsilon$ real) | **`2,20×–2,50×`** *(calibrado en test `xUnit`)* | Mantiene SSTO imposible en 1:5 y exige 2 etapas para LEO y 3–4 etapas + Al-Li 2195 + Hydrolox para Ascenso Directo lunar. |
| Factor de ajuste $I_{sp}$ *(opcional complementario)* | `1,00×` | `1,00×` *(o `~0,65×` si se combina con menor $k_\varepsilon$)* | Elegir y congelar una única combinación limpia validada en `ScalingLaws1To5Tests.cs`. |
| Factor Sutton-Graves $k_{\text{SG}}$ | `1,00×` | **`S^{1,5} = 11,1803×`** *(evalúa con $v_{\text{eq}} = v\sqrt{S}$)* | Restaura picos térmicos equivalentes a `~161 W/cm²` convectivos (`~350 W/cm²` totales) en retorno lunar → LI-900 falla, Avcoat/PICA-X sobrevive. |

### Contratos de verificación matemática (`SimCore.Tests` — `xUnit`)

1. **`Atmosphere1976Tests`:**
   - Modo `1:1`: valida las 7 capas base NASA (`0 m`, `11 km`, `20 km`, `32 km`, `47 km`, `51 km`, `71 km`, `84,852 km`) con error relativo `< 0,1 %`.
   - Modo `1:5` (`0,78×`): valida compresión continua, presión a nivel del mar idéntica (`101.325 Pa`), densidad `1,2250 kg/m³` y decaimiento suave a 0 sobre el tope.
2. **`RocketMassSteinerTests`:**
   - Cohete referencia de `146 t`: CoM `8,74 m` lleno → `15,58 m` vacío (`+6,84 m`) y caída de inercia de cabeceo `~70 %` (`5,55M` → `1,67M kg·m²`).
   - Tsiolkovski `1:1` ($I_{sp}=320\text{ s}$, $\varepsilon=0{,}08$, $9.400\text{ m/s}$): 1 etapa $MR=19{,}99 > 12{,}50$ (imposible); 2 etapas `2,44 %`; 3 etapas `3,08 %`; 4 etapas `3,33 %`; ida lunar `15.300 m/s` ≈ `0,60 %`.
3. **`ScalingLaws1To5Tests`:**
   - **Test anti-SSTO:** 1 etapa con Acero 301 ($\varepsilon_{\text{base}} = 0{,}12$ escalado) + Kerolox **no** alcanza el $\Delta v$ práctico LEO en 1:5.
   - **Test LEO 2 etapas:** 2 etapas con Kerolox + Al 2219 alcanzan LEO 1:5 con margen positivo.
   - **Test Ascenso Directo Lunar:** misión ida y vuelta Tierra–Luna–Tierra en 1:5 exige 3–4 etapas con Al-Li 2195 + Hydrolox en etapas superiores.
4. **`SuttonGravesTests`:**
   - Caso NASA `1:1`: `13,64 W/cm²` (`±0,05`).
   - Caso retorno Apollo `1:1`: `161,2 W/cm²` convectivos (`±0,5`).
   - Caso retorno lunar `1:5` calibrado ($\times 11{,}1803$): supera el límite de `LI-900` (fallo garantizado) y queda dentro de la envolvente de `Avcoat` / `PICA-X` (supervivencia garantizada).
5. **`UniversalKeplerAndSoiTests`:**
   - Propagación sin `NaN` en $e = 0$, $e = 0{,}7$, $e = 0{,}9999$, $e = 1{,}0$ y $e = 1{,}4$.
   - Referencias Tierra–Luna `1:1`: SOI lunar `66.194 km`, LEO 200 km `7.788,5 m/s`, TLI ideal `3.133,1 m/s`, $v_\infty \approx 831{,}6\text{ m/s}$, LLO 100 km `1.633,8 m/s`, LOI `821,9 m/s`.
   - Test de *Time Warp* `100.000×`: detector adaptativo + Brent localiza el cruce de la SOI lunar móvil con error `< 0,1 s` y **0 tunneling**.

---

## 5. Esquemas JSON v1 (`TECH-007`)

### 5.1 Regla crítica de persistencia: `OrbitalState` vs `SurfaceState`

Una nave posada sobre un planeta o luna rotante **jamás** se guarda como vector orbital inercial `(r, v)`: el redondeo de rotación y los cambios de LOD del terreno la entierran o la catapultean al recargar. Desde el día 1, cada nave serializa un objeto `state` discriminado por `kind`:

```json
{
  "schemaVersion": 1,
  "savedAtUtc": "2026-12-04T04:00:00Z",
  "rulesPreset": "scale_1to5_calibrated",
  "simTimeSeconds": 86420.5,
  "vessels": [
    {
      "vesselId": "vessel-leo-01",
      "name": "Orbital-Test-2S",
      "craftBlueprintRef": "rocket_box_2stage.json",
      "physicsMode": "OnRails",
      "state": {
        "kind": "OrbitalState",
        "bodyId": "earth",
        "epochSeconds": 86420.5,
        "positionMeters64": [1374200.0, 0.0, 0.0],
        "velocityMetersPerSec64": [0.0, 0.0, 3406.2],
        "attitudeQuat": [0.0, 0.0, 0.0, 1.0],
        "angularVelocityRadSec": [0.0, 0.0, 0.0]
      },
      "stageIndex": 1,
      "resources": {
        "kerolox_kg": 4200.0,
        "electric_wh": 980.0
      }
    },
    {
      "vesselId": "vessel-pad-01",
      "name": "Lander-Polar-01",
      "craftBlueprintRef": "lander_direct_ascent.json",
      "physicsMode": "JoltLocal",
      "state": {
        "kind": "SurfaceState",
        "bodyId": "moon",
        "latitudeDeg": -89.68,
        "longitudeDeg": 129.4,
        "altAboveTerrainMeters": 0.02,
        "localRotationQuat": [0.0, 0.0, 0.0, 1.0],
        "clamped": true
      },
      "stageIndex": 2,
      "resources": {
        "hydrolox_kg": 1850.0,
        "electric_wh": 1420.0
      }
    }
  ]
}
```

### 5.2 Esquema de definición de nave JSON v1 (Fases 0 y 1, pre-VAB)

Este mismo contrato es el que producirá `VabPartGraph` en Fase 2 (`TECH-017`), evitando reescrituras:

```json
{
  "schemaVersion": 1,
  "craftId": "rocket_box_2stage",
  "displayName": "Cohete Caja 2 Etapas (Fase 0)",
  "rootPartId": "capsule_01",
  "parts": [
    {
      "partId": "capsule_01",
      "partType": "command_pod",
      "parentPartId": null,
      "attachNode": "root",
      "localPositionMeters": [0.0, 14.0, 0.0],
      "dryMassKg": 1200.0,
      "materialId": "al_2219_t87",
      "tpsId": "avcoat",
      "stageIndex": 2
    },
    {
      "partId": "tank_s2",
      "partType": "fuel_tank",
      "parentPartId": "capsule_01",
      "attachNode": "bottom",
      "localPositionMeters": [0.0, 10.5, 0.0],
      "dryMassKg": 1450.0,
      "propellantId": "kerolox",
      "propellantMassKg": 12000.0,
      "materialId": "al_2219_t87",
      "stageIndex": 1
    },
    {
      "partId": "engine_s2",
      "partType": "liquid_engine",
      "parentPartId": "tank_s2",
      "attachNode": "bottom",
      "localPositionMeters": [0.0, 8.0, 0.0],
      "dryMassKg": 420.0,
      "propellantId": "kerolox",
      "thrustVacNewtons": 180000.0,
      "ispSeaLevelSec": 265.0,
      "ispVacSec": 340.0,
      "nozzleExitAreaM2": 0.45,
      "exitPressurePa": 18000.0,
      "gimbalMaxDeg": 4.0,
      "stageIndex": 1
    },
    {
      "partId": "decoupler_s1",
      "partType": "decoupler",
      "parentPartId": "engine_s2",
      "attachNode": "bottom",
      "localPositionMeters": [0.0, 7.2, 0.0],
      "dryMassKg": 180.0,
      "ejectionImpulseNs": 1500.0,
      "stageIndex": 1
    },
    {
      "partId": "tank_s1",
      "partType": "fuel_tank",
      "parentPartId": "decoupler_s1",
      "attachNode": "bottom",
      "localPositionMeters": [0.0, 3.8, 0.0],
      "dryMassKg": 4800.0,
      "propellantId": "kerolox",
      "propellantMassKg": 52000.0,
      "materialId": "steel_301_fh",
      "stageIndex": 0
    },
    {
      "partId": "engine_s1",
      "partType": "liquid_engine",
      "parentPartId": "tank_s1",
      "attachNode": "bottom",
      "localPositionMeters": [0.0, 0.6, 0.0],
      "dryMassKg": 1150.0,
      "propellantId": "kerolox",
      "thrustVacNewtons": 1100000.0,
      "ispSeaLevelSec": 282.0,
      "ispVacSec": 311.0,
      "nozzleExitAreaM2": 0.55,
      "exitPressurePa": 75000.0,
      "gimbalMaxDeg": 6.0,
      "stageIndex": 0
    }
  ]
}
```

---

## 6. ADRs Fundacionales a Formalizar en Sprint 0 (`TECH-002` y `SPIKE-001`)

Cada ADR vivirá en `docs/adr/ADR-00X-*.md` con formato ligero (*Contexto / Decisión / Consecuencias / Revisión*):

| ADR | Decisión congelada | Motivo verificado (fuente: Informe + Carbon-High) |
| :--- | :--- | :--- |
| **ADR-001** | **100 % C# (`net8.0`) + `SimCore` libre de Godot** | Elimina frontera C# ↔ GDScript (sin boxing `Variant` ni tipos duplicados) y habilita tests `xUnit` en `< 1 s`. Exige perfilado de GC en VS 2026 / `dotnet-trace`. |
| **ADR-002** | **Solo 2 modos físicos (`Jolt Local + Krakensbane` ↔ `On-Rails`) + `max_linear_velocity = 5000`** | Mantiene colisiones de staging/cofias (y futuro docking) en Jolt, evita el frenado fantasma a `500 m/s`, valida primero el pivote de Jolt al mover `center_of_mass` antes de sumar $\Delta\mathbf{v}=\boldsymbol{\omega}\times\Delta\mathbf{r}_{\text{CoM}}$, y alimenta el D-term del PID TVC solo con $\boldsymbol{\omega}$ medida. |
| **ADR-003** | **Leyes de Escalado 1:5 en `SimRulesConfig` (con opción 1:1)** | Resuelve el colapso de Tsiolkovski (SSTO trivial), Sutton-Graves (< 9 % calor) y atmósfera burbuja en escala 1:5. Protegido por regresión automática `xUnit`. |
| **ADR-004** | **Variables Universales (Stumpff) + SOI Brent + RK4 / RK45 async** | Elimina singularidad $e=1$ y `NaN` en hipérbolas lunares ($e>1$), erradica *tunneling* de SOI a `100.000×`, descarta Yoshida-4 bajo empuje/arrastre no conservativos y protege `AssemblyLoadContext` con `CancellationToken` en `_ExitTree()`. |
| **ADR-005** | **Sin `godot_voxel`, sin `HeightMapShape3D`, sin QGIS; Pool ~300 nodos + Viewport Único Reverse-Z primero** | Evita compilación custom C++, cizalla en esquinas de *Cube-Sphere*, tirones BVH (`ConcavePolygonShape3D` `<3 km`, `ThreadPool`, 1/frame, sin *skirts*), bloat de QGIS (reemplazado por Python 3.12) y sobre-ingeniería de `RenderingServer`/Dual-Viewport en RTX 3050 (6 GB). |
| **ADR-006** | **Persistencia JSON v1 (`OrbitalState` vs `SurfaceState`) + `SimCore` v1.0 sin `LunarBaseCatchUpSim`** | Evita deriva/enterramiento de naves en astros rotantes y protege el alcance del Producto 1.0 (Capítulo 1 = Ascenso Directo + Economía de Plataforma). |

---

## 7. Secuencia de Ejecución del Sprint 0 (Grafo de Dependencias + QA)

```mermaid
flowchart TD
    T1["TECH-001 (6 h)\nSetup .NET 8 + Godot 4.7.2\n+ Breakpoint sin _console.exe"] --> T2["TECH-002 (10 h)\nExploradorEspacial.sln\n+ LFS + ADRs"]
    T2 --> T3["TECH-003 (12 h)\nAtmosphere1976 + 0,78x"]
    T2 --> T6["TECH-006 (20 h)\nUniversalKepler Stumpff\n+ SOI Brent"]
    T2 --> T7["TECH-007 (10 h)\nPersistenceService JSON v1\nOrbitalState vs SurfaceState"]
    T3 --> T4["TECH-004 (16 h)\nRocketMassSteiner +\nDeLaval/Summerfield"]
    T4 --> T5["TECH-005 (16 h)\nSimRulesConfig 1:5 +\nSuttonGraves S^1,5"]
    T4 --> SP1["SPIKE-001 (14 h)\nSpike Jolt: pivote CoM,\nmax_v=5000, PID omega"]
    T7 --> SP1
    T5 --> US1["US-001 (14 h)\nUser Story Vertical Slice:\nCohete 2 etapas + Krakensbane"]
    T6 --> US1
    SP1 --> US1
    US1 --> QA1["QA-001 (10 h)\nPlan QA + Auditoría NASA/1:5\n+ Perfilado GC VS 2026"]
    QA1 --> G1["GATE-01 (6 h)\nGate Go/No-Go #1\nCierre formal Fase 0"]
```

### Cadencia recomendada (ritmo realista *part-time* ~11 h/semana ≈ 12 semanas / ~2,8 meses)

| Bloque | Semanas (part-time) | Features | Ítems | Foco concreto |
| :--- | :---: | :---: | :--- | :--- |
| **Bloque A — Arranque** | Semanas 1–2 | `FEAT-01` | `TECH-001`, `TECH-002` (16 h) | Entorno limpio, primer breakpoint funcionando, solución `net8.0` compilando y ADRs escritos. |
| **Bloque B — Física Atmosférica y Másica** | Semanas 3–5 | `FEAT-02` | `TECH-003`, `TECH-004`, `TECH-005` (44 h) | `SimCore` puro en verde: NASA 1976, Steiner 146 t, De Laval/Summerfield, Leyes 1:5 y Sutton-Graves. |
| **Bloque C — Orbital y Persistencia** | Semanas 6–8 | `FEAT-02`, `FEAT-03` | `TECH-006`, `TECH-007` (30 h) | Variables Universales (Stumpff), detector SOI Brent a `100.000×` y JSON v1 (`OrbitalState` vs `SurfaceState`). |
| **Bloque D — Jolt + Vertical Slice + QA + Gate** | Semanas 9–12 | `FEAT-03` | `SPIKE-001`, `US-001`, `QA-001`, `GATE-01` (44 h) | Spike de pivote Jolt, User Story cohete 2 etapas con 3+ rebases *Krakensbane*, auditoría QA/GC formal (`QA-001`) y aprobación `GATE-01`. |

---

## 8. Plan de QA del Sprint 0 (`QA-001`) y Checklist Verificable de Salida — Gate `Go/No-Go #1` (`GATE-01`)

Antes de aprobar `GATE-01`, la tarea **`QA-001`** ejecuta la verificación formal de los **10 puntos** siguientes (cumpliendo la **DoD** de [`DOR_Y_DOD.md`](./DOR_Y_DOD.md) con `0` bugs `P0`/`P1` abiertos):

- [ ] **1. Entorno limpio:** `dotnet --list-sdks` muestra `8.0.x` y `10.0.401`; Godot 4.7.2 `.NET` corre en Vulkan Forward+ y el breakpoint C# frena lanzando `Godot_v4.7.2-stable_mono_win64.exe` (nunca `_console.exe`).
- [ ] **2. Solución desacoplada:** `SimCore` (`net8.0`) compila sin ninguna referencia a Godot y `dotnet test` ejecuta toda la suite en **`< 1 s`**.
- [ ] **3. U.S. Standard Atmosphere 1976:** Error `< 0,1 %` frente a tablas NASA (0 m a 84,852 km) en modo `1:1` + compresión vertical `0,78×` verificada en modo `1:5`.
- [ ] **4. Tsiolkovski + Calibración 1:5:** `1:1` reproduce $MR=19{,}99 > 12{,}50$; `1:5` calibrado verifica por test que 1 etapa de Acero 301 **no** llega a LEO, 2 etapas llegan justo a LEO, y la ida/vuelta lunar exige 3–4 etapas con Al-Li 2195 + Hydrolox.
- [ ] **5. Sutton-Graves 1:1 y 1:5:** Reproduce `13,64 W/cm²` (NASA) y `161,2 W/cm²` (Apollo `1:1`); en `1:5` ($\times 11{,}18$) verifica que `LI-900` falla y `Avcoat`/`PICA-X` sobrevive.
- [ ] **6. Variables Universales + SOI Brent:** Cero `NaN` en elipses ($e=0{,}7$), parábolas ($e=1$) e hipérbolas ($e=1{,}4$); cruce de SOI lunar sin *tunneling* a `100.000×` (`< 0,1 s`).
- [ ] **7. Persistencia JSON v1:** Tests *round-trip* en verde separando `OrbitalState` y `SurfaceState` (0 deriva al rotar el astro).
- [ ] **8. Validación empírica de Jolt Physics:** Comportamiento del pivote al mover `center_of_mass` documentado en ADR, `max_linear_velocity = 5000`, cero escalado no uniforme en colisionadores y PID TVC usando solo $\boldsymbol{\omega}$ medida.
- [ ] **9. Vertical Slice en Godot 4.7.2:** Cohete caja de 2 etapas despega desde JSON v1, separa etapa a **`> 600 m/s`** sin frenado fantasma y realiza **3+ rebases de *Krakensbane* con cero *jitter***.
- [ ] **10. Perfilado de GC `.NET`:** Sesión medida con **Visual Studio 2026 Diagnostic Tools** (o `dotnet-trace`) confirmando asignaciones nulas/despreciables en el bucle `_IntegrateForces`.
