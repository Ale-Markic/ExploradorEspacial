<#
.SYNOPSIS
    Sincroniza de forma 100 % idempotente el backlog de Explorador Espacial hacia GitHub
    (repositorio, labels, milestones, issues, GitHub Project v2 con campos custom y push).

.DESCRIPTION
    Compatible con Windows PowerShell 5.1 y PowerShell 7+.
    Lee docs/backlog/backlog.json en UTF-8 y sincroniza sin duplicar:
      1. Verifica GitHub CLI (gh), autenticacion y scope 'project'.
      2. Verifica remoto 'origin'; si no existe, crea el repositorio en GitHub.
      3. Crea/actualiza todas las labels.
      4. Crea/actualiza todos los milestones.
      5. Crea/actualiza todos los issues emparejados por prefijo [US/TECH/SPIKE/QA/GATE/EPIC-XXX].
      6. Crea/reutiliza el GitHub Project v2, configura los campos custom
         (Tipo, Feature, Sprint, Prioridad, Estado, Estimacion, Story Points), vincula cada issue y asigna sus campos.
      7. Empuja la rama local actual hacia origin.

.PARAMETER Visibility
    Visibilidad del repositorio si se debe crear: 'private' (por defecto) o 'public'.

.PARAMETER DryRun
    Muestra exactamente las acciones que se ejecutarian sin modificar nada en GitHub ni hacer push.

.PARAMETER BacklogPath
    Ruta opcional al archivo backlog.json. Por defecto usa <repoRoot>\docs\backlog\backlog.json.

.PARAMETER Owner
    Usuario u organizacion de GitHub propietaria del repositorio/Project. Si se omite, se autodetecta.

.PARAMETER ResetStatus
    Si se especifica, sobrescribe el campo 'Estado' de los items ya existentes en el Project v2 con el valor de backlog.json. Por defecto preserva el estado actual de las tarjetas ya creadas (idempotencia no destructiva).

.EXAMPLE
    powershell -ExecutionPolicy Bypass -File .\scripts\github\sync_to_github.ps1 -DryRun

.EXAMPLE
    powershell -ExecutionPolicy Bypass -File .\scripts\github\sync_to_github.ps1 -Visibility private
#>
[CmdletBinding()]
param(
    [ValidateSet("private", "public")]
    [string]$Visibility = "private",

    [switch]$DryRun,

    [string]$BacklogPath = "",

    [string]$Owner = "",

    [switch]$ResetStatus
)

Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

# Forzar salida UTF-8 en consola y pipes para acentos y simbolos (Delta-v, em-dash, etc.)
$OutputEncoding = New-Object System.Text.UTF8Encoding($false)
try {
    [Console]::OutputEncoding = [System.Text.Encoding]::UTF8
} catch {
    # Ignorar si el host no expone Console handle
}

function Write-Step {
    param([string]$Message)
    Write-Host ""
    Write-Host "==> $Message" -ForegroundColor Cyan
}

function Write-Info {
    param([string]$Message)
    Write-Host "    $Message" -ForegroundColor Gray
}

function Write-Ok {
    param([string]$Message)
    Write-Host "    [OK] $Message" -ForegroundColor Green
}

function Write-Warn {
    param([string]$Message)
    Write-Host "    [WARN] $Message" -ForegroundColor Yellow
}

function Resolve-GhExecutable {
    $cmd = Get-Command gh -ErrorAction SilentlyContinue
    if ($null -ne $cmd) {
        return $cmd.Source
    }

    $defaultPath = "C:\Program Files\GitHub CLI\gh.exe"
    if (Test-Path $defaultPath) {
        $ghDir = Split-Path -Parent $defaultPath
        if ($env:Path -notlike "*$ghDir*") {
            $env:Path = "$env:Path;$ghDir"
        }
        return $defaultPath
    }

    throw "No se encontro GitHub CLI ('gh'). Instalalo con: winget install --id GitHub.cli --silent --accept-package-agreements --accept-source-agreements"
}

function Invoke-Gh {
    param(
        [string]$GhExe,
        [string[]]$Arguments,
        [switch]$AllowFailure
    )

    $prevPreference = $ErrorActionPreference
    $ErrorActionPreference = "Continue"
    try {
        $outputLines = & $GhExe @Arguments 2>&1
        $exitCode = $LASTEXITCODE
    } finally {
        $ErrorActionPreference = $prevPreference
    }

    $outputText = ($outputLines | ForEach-Object { $_.ToString() }) -join "`n"
    if (($exitCode -ne 0) -and (-not $AllowFailure)) {
        throw "Error ejecutando 'gh $($Arguments -join ' ')' (exit $exitCode):`n$outputText"
    }

    return New-Object PSObject -Property @{
        ExitCode = $exitCode
        Output   = $outputText
    }
}

function Write-Utf8NoBomTempFile {
    param([string]$Content)
    $tmpPath = [System.IO.Path]::GetTempFileName()
    $utf8NoBom = New-Object System.Text.UTF8Encoding($false)
    [System.IO.File]::WriteAllText($tmpPath, $Content, $utf8NoBom)
    return $tmpPath
}

function Build-IssueBody {
    param(
        [PSObject]$Issue,
        [hashtable]$EpicsById,
        [hashtable]$FeaturesById,
        [string]$SchemaVersion = "2.1.0"
    )

    $depsText = "Ninguna"
    if (($null -ne $Issue.dependencies) -and ($Issue.dependencies.Count -gt 0)) {
        $depsText = ($Issue.dependencies | ForEach-Object { "``$_``" }) -join ", "
    }

    $epicLabel = $Issue.epic_id
    if (($null -ne $EpicsById) -and $EpicsById.ContainsKey($Issue.epic_id)) {
        $epicLabel = $EpicsById[$Issue.epic_id].title
    }

    $featureLabel = $Issue.feature_id
    if (($null -ne $FeaturesById) -and $FeaturesById.ContainsKey($Issue.feature_id)) {
        $featureLabel = $FeaturesById[$Issue.feature_id].title
    }

    $lines = New-Object System.Collections.Generic.List[string]
    $lines.Add("| Campo | Valor |")
    $lines.Add("| :--- | :--- |")
    $lines.Add("| **ID** | ``$($Issue.id)`` |")
    $lines.Add("| **Tipo** | $($Issue.work_item_type) |")
    $lines.Add("| **Épica** | $epicLabel |")
    $lines.Add("| **Feature** | $featureLabel |")
    $lines.Add("| **Milestone** | ``$($Issue.milestone)`` |")
    $lines.Add("| **Sprint** | $($Issue.sprint) |")
    $lines.Add("| **Prioridad** | ``$($Issue.priority)`` |")
    $lines.Add("| **Estimación** | $($Issue.estimate_hours) h |")
    $lines.Add("| **Story Points** | $($Issue.story_points) SP |")
    $lines.Add("| **Estado inicial** | ``$($Issue.status)`` |")
    $lines.Add("| **Dependencias** | $depsText |")
    $lines.Add("")

    $ctxProp = $Issue.PSObject.Properties["context"]
    if (($null -ne $ctxProp) -and (-not [string]::IsNullOrWhiteSpace([string]$ctxProp.Value))) {
        $lines.Add("## Contexto")
        $lines.Add("")
        $lines.Add([string]$ctxProp.Value)
        $lines.Add("")
    }

    $usProp = $Issue.PSObject.Properties["user_story"]
    if (($null -ne $usProp) -and ($null -ne $usProp.Value)) {
        $us = $usProp.Value
        $lines.Add("## Historia de Usuario")
        $lines.Add("")
        $lines.Add("- **Como** $($us.as_a)")
        $lines.Add("- **Quiero** $($us.i_want)")
        $lines.Add("- **Para** $($us.so_that)")
        $lines.Add("")
    }

    $lines.Add("## Especificación Detallada")
    $lines.Add("")
    $lines.Add([string]$Issue.description)
    $lines.Add("")

    $stepsProp = $Issue.PSObject.Properties["implementation_steps"]
    if (($null -ne $stepsProp) -and ($null -ne $stepsProp.Value) -and (@($stepsProp.Value).Count -gt 0)) {
        $lines.Add("## Plan de Implementación")
        $lines.Add("")
        $stepNum = 0
        foreach ($st in @($stepsProp.Value)) {
            $stepNum++
            $lines.Add("$stepNum. $st")
        }
        $lines.Add("")
    }

    $inProp = $Issue.PSObject.Properties["in_scope"]
    $outProp = $Issue.PSObject.Properties["out_of_scope"]
    $hasIn = ($null -ne $inProp) -and ($null -ne $inProp.Value) -and (@($inProp.Value).Count -gt 0)
    $hasOut = ($null -ne $outProp) -and ($null -ne $outProp.Value) -and (@($outProp.Value).Count -gt 0)
    if ($hasIn -or $hasOut) {
        $lines.Add("## Alcance: Qué Entra / Qué Queda Fuera")
        $lines.Add("")
        if ($hasIn) {
            $lines.Add("### Qué Entra (In Scope)")
            foreach ($s in @($inProp.Value)) {
                $lines.Add("- $s")
            }
            $lines.Add("")
        }
        if ($hasOut) {
            $lines.Add("### Qué Queda Fuera (Out of Scope)")
            foreach ($s in @($outProp.Value)) {
                $lines.Add("- $s")
            }
            $lines.Add("")
        }
    }

    $delivProp = $Issue.PSObject.Properties["deliverables"]
    if (($null -ne $delivProp) -and ($null -ne $delivProp.Value) -and (@($delivProp.Value).Count -gt 0)) {
        $lines.Add("## Entregables")
        $lines.Add("")
        foreach ($dlv in @($delivProp.Value)) {
            $lines.Add("- $dlv")
        }
        $lines.Add("")
    }

    $risksProp = $Issue.PSObject.Properties["risks_and_mitigations"]
    if (($null -ne $risksProp) -and ($null -ne $risksProp.Value) -and (@($risksProp.Value).Count -gt 0)) {
        $lines.Add("## Riesgos y Mitigaciones")
        $lines.Add("")
        $lines.Add("| Riesgo | Mitigación Técnica |")
        $lines.Add("| :--- | :--- |")
        foreach ($rm in @($risksProp.Value)) {
            $rText = ([string]$rm.risk) -replace "\|", "\|"
            $mText = ([string]$rm.mitigation) -replace "\|", "\|"
            $lines.Add("| $rText | $mText |")
        }
        $lines.Add("")
    }

    $lines.Add("## Criterios de Aceptación")
    $lines.Add("")
    foreach ($ac in @($Issue.acceptance_criteria)) {
        $lines.Add("- [ ] $ac")
    }
    $lines.Add("")

    $qaProp = $Issue.PSObject.Properties["qa_verification"]
    if (($null -ne $qaProp) -and (-not [string]::IsNullOrWhiteSpace([string]$qaProp.Value))) {
        $lines.Add("## Verificación QA")
        $lines.Add("")
        $lines.Add([string]$qaProp.Value)
        $lines.Add("")
    }

    $refsProp = $Issue.PSObject.Properties["references"]
    if (($null -ne $refsProp) -and ($null -ne $refsProp.Value) -and (@($refsProp.Value).Count -gt 0)) {
        $lines.Add("## Referencias")
        $lines.Add("")
        foreach ($rf in @($refsProp.Value)) {
            $lines.Add("- ``$rf``")
        }
        $lines.Add("")
    }

    $dorProp = $Issue.PSObject.Properties["dor_checklist"]
    if (($null -ne $dorProp) -and ($null -ne $dorProp.Value) -and (@($dorProp.Value).Count -gt 0)) {
        $lines.Add("## Definition of Ready (DoR)")
        $lines.Add("")
        foreach ($d in @($dorProp.Value)) {
            $lines.Add("- [ ] $d")
        }
        $lines.Add("")
    }

    $dodProp = $Issue.PSObject.Properties["dod_checklist"]
    if (($null -ne $dodProp) -and ($null -ne $dodProp.Value) -and (@($dodProp.Value).Count -gt 0)) {
        $lines.Add("## Definition of Done (DoD)")
        $lines.Add("")
        foreach ($d in @($dodProp.Value)) {
            $lines.Add("- [ ] $d")
        }
        $lines.Add("")
    }

    $lines.Add("---")
    $lines.Add("_Sincronizado automáticamente desde ``docs/backlog/backlog.json`` (esquema ``$SchemaVersion``) mediante ``scripts/github/sync_to_github.ps1``. Estándares completos en ``docs/backlog/DOR_Y_DOD.md``._")

    return ($lines -join "`n")
}

function Get-RepoFullNameFromRemote {
    param([string]$RemoteUrl)

    if ($RemoteUrl -match "github\.com[:/](?<owner>[^/]+)/(?<repo>[^/\.]+)(\.git)?$") {
        return "$($Matches['owner'])/$($Matches['repo'])"
    }
    return ""
}

function Get-IssueIdPrefix {
    param([string]$Title)
    if ($Title -match "^\[((?:US|TECH|SPIKE|QA|GATE|EPIC|EE)-\d+)\]") {
        return $Matches[1]
    }
    return ""
}

# ==============================================================================
# 1. Resolver rutas y cargar backlog.json en UTF-8
# ==============================================================================
Write-Step "Cargando configuración y backlog.json"

$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$repoRoot = (Resolve-Path (Join-Path $scriptDir "..\..")).Path

if ([string]::IsNullOrWhiteSpace($BacklogPath)) {
    $BacklogPath = Join-Path $repoRoot "docs\backlog\backlog.json"
}

if (-not (Test-Path $BacklogPath)) {
    throw "No se encontro el archivo de backlog en: $BacklogPath"
}

$rawJson = [System.IO.File]::ReadAllText($BacklogPath, [System.Text.Encoding]::UTF8)
$backlog = $rawJson | ConvertFrom-Json

$repoName = $backlog.project.repo_name
$projectTitle = $backlog.project.project_title
$labels = @($backlog.labels)
$milestones = @($backlog.milestones)
$epics = @($backlog.epics)
$features = @($backlog.features)
$projectFields = @($backlog.project_fields)
$issues = @($backlog.issues)

$epicsById = @{}
foreach ($ep in $epics) { $epicsById[$ep.id] = $ep }
$featuresById = @{}
foreach ($ft in $features) { $featuresById[$ft.id] = $ft }
$milestonesById = @{}
foreach ($ms in $milestones) { $milestonesById[$ms.id] = $ms }

Write-Ok "Backlog cargado (schema $($backlog.schema_version)): $($epics.Count) épicas, $($features.Count) features, $($labels.Count) labels, $($milestones.Count) milestones, $($issues.Count) issues, $($projectFields.Count) campos de Project."
if ($DryRun) {
    Write-Warn "MODO DRY-RUN ACTIVO: no se realizarán cambios en GitHub ni git push."
}

# ==============================================================================
# 2. Verificar GitHub CLI (gh), autenticacion y scope 'project'
# ==============================================================================
Write-Step "Verificando GitHub CLI (gh), autenticación y scope 'project'"

$ghExe = Resolve-GhExecutable
$verResult = Invoke-Gh -GhExe $ghExe -Arguments @("--version")
$ghFirstLine = ($verResult.Output -split "`n")[0]
Write-Ok "Detectado: $ghFirstLine ($ghExe)"

$authResult = Invoke-Gh -GhExe $ghExe -Arguments @("auth", "status") -AllowFailure
$isAuthenticated = ($authResult.ExitCode -eq 0)
$hasProjectScope = $false

if ($isAuthenticated) {
    if ($authResult.Output -match "(?mi)Token scopes:.*(?<![:\w-])project(?![:\w-])") {
        $hasProjectScope = $true
    }
}

if (-not $isAuthenticated) {
    $msg = "GitHub CLI no está autenticado. Ejecutá manualmente:`n  gh auth login -s project"
    if ($DryRun) {
        Write-Warn "$msg"
        Write-Info "[DRY-RUN] Continuando simulación offline del plan completo..."
    } else {
        throw $msg
    }
} elseif (-not $hasProjectScope) {
    $msg = "La sesión de GitHub CLI no incluye el scope 'project' requerido para GitHub Projects v2.`nEjecutá manualmente:`n  gh auth refresh -s project`n(o autenticá desde cero con: gh auth login -s project)"
    if ($DryRun) {
        Write-Warn "$msg"
        Write-Info "[DRY-RUN] Continuando simulación offline del plan completo..."
    } else {
        throw $msg
    }
} else {
    Write-Ok "Autenticación activa con scope 'project' verificado."
}

# ==============================================================================
# 3. Verificar repositorio Git local, remoto 'origin' y owner
# ==============================================================================
Write-Step "Verificando repositorio Git local y remoto 'origin'"

Push-Location $repoRoot
try {
    $prevErr = $ErrorActionPreference
    $ErrorActionPreference = "Continue"
    $isGitRepo = (& git rev-parse --is-inside-work-tree 2>$null)
    $currentBranch = (& git rev-parse --abbrev-ref HEAD 2>$null)
    $originUrl = (& git remote get-url origin 2>$null)
    $originExit = $LASTEXITCODE
    $ErrorActionPreference = $prevErr

    if ($isGitRepo -ne "true") {
        throw "La carpeta '$repoRoot' no es un repositorio Git. Inicializalo con 'git init -b main'."
    }
    if ([string]::IsNullOrWhiteSpace($currentBranch) -or ($currentBranch -eq "HEAD")) {
        $currentBranch = $backlog.project.default_branch
    }
    Write-Ok "Repositorio Git local activo en rama '$currentBranch'."

    $hasOrigin = (($originExit -eq 0) -and (-not [string]::IsNullOrWhiteSpace($originUrl)))
    $repoFullName = ""

    if ($hasOrigin) {
        Write-Ok "Remoto 'origin' existente: $originUrl"
        $repoFullName = Get-RepoFullNameFromRemote -RemoteUrl $originUrl
    }

    if ([string]::IsNullOrWhiteSpace($Owner)) {
        if (-not [string]::IsNullOrWhiteSpace($repoFullName)) {
            $Owner = ($repoFullName -split "/")[0]
        } elseif ($isAuthenticated) {
            $ownerRes = Invoke-Gh -GhExe $ghExe -Arguments @("api", "user", "--jq", ".login")
            $Owner = $ownerRes.Output.Trim()
        } else {
            $Owner = "<TU_USUARIO_GITHUB>"
        }
    }

    if ([string]::IsNullOrWhiteSpace($repoFullName)) {
        $repoFullName = "$Owner/$repoName"
    }

    if (-not $hasOrigin) {
        $repoCreateTarget = $repoName
        if ((-not [string]::IsNullOrWhiteSpace($Owner)) -and ($Owner -ne "<TU_USUARIO_GITHUB>")) {
            $repoCreateTarget = $repoFullName
        }

        if ($DryRun) {
            Write-Info "[DRY-RUN] Crearía repositorio: gh repo create $repoCreateTarget --$Visibility --source=. --remote=origin"
        } else {
            Write-Info "Creando repositorio remoto '$repoCreateTarget' (--$Visibility)..."
            $null = Invoke-Gh -GhExe $ghExe -Arguments @("repo", "create", $repoCreateTarget, "--$Visibility", "--source=.", "--remote=origin")
            $originUrl = (& git remote get-url origin 2>$null)
            $detectedFull = Get-RepoFullNameFromRemote -RemoteUrl $originUrl
            if (-not [string]::IsNullOrWhiteSpace($detectedFull)) {
                $repoFullName = $detectedFull
                $Owner = ($repoFullName -split "/")[0]
            }
            Write-Ok "Repositorio creado y remoto 'origin' configurado: $repoFullName"
        }
    }

    # ==========================================================================
    # 4. Sincronizar Labels (idempotente)
    # ==========================================================================
    Write-Step "Sincronizando Labels ($($labels.Count) definidas)"

    $existingLabels = @{}
    if ($isAuthenticated -and (-not $DryRun -or $hasOrigin)) {
        $lblRes = Invoke-Gh -GhExe $ghExe -Arguments @("label", "list", "--repo", $repoFullName, "--json", "name,color,description", "--limit", "500") -AllowFailure
        if (($lblRes.ExitCode -eq 0) -and (-not [string]::IsNullOrWhiteSpace($lblRes.Output))) {
            $parsedLabels = $lblRes.Output | ConvertFrom-Json
            foreach ($el in @($parsedLabels)) {
                $existingLabels[$el.name] = $el
            }
        }
    }

    $lblCreated = 0
    $lblUpdated = 0
    foreach ($lbl in $labels) {
        $exists = $existingLabels.ContainsKey($lbl.name)
        if ($DryRun) {
            if ($exists) {
                $lblUpdated++
            } else {
                $lblCreated++
            }
        } else {
            $null = Invoke-Gh -GhExe $ghExe -Arguments @(
                "label", "create", $lbl.name,
                "--repo", $repoFullName,
                "--color", $lbl.color,
                "--description", $lbl.description,
                "--force"
            )
            if ($exists) { $lblUpdated++ } else { $lblCreated++ }
        }
    }

    if ($DryRun) {
        Write-Info "[DRY-RUN] Labels planificadas: $lblCreated a crear, $lblUpdated a actualizar."
    } else {
        Write-Ok "Labels sincronizadas: $lblCreated creadas, $lblUpdated actualizadas."
    }

    # ==========================================================================
    # 5. Sincronizar Milestones (idempotente)
    # ==========================================================================
    Write-Step "Sincronizando Milestones ($($milestones.Count) definidos)"

    $existingMilestones = @{}
    if ($isAuthenticated -and (-not $DryRun -or $hasOrigin)) {
        $msRes = Invoke-Gh -GhExe $ghExe -Arguments @("api", "repos/$repoFullName/milestones?state=all&per_page=100") -AllowFailure
        if (($msRes.ExitCode -eq 0) -and (-not [string]::IsNullOrWhiteSpace($msRes.Output))) {
            $parsedMs = $msRes.Output | ConvertFrom-Json
            foreach ($em in @($parsedMs)) {
                $existingMilestones[$em.title] = $em
            }
        }
    }

    $msCreated = 0
    $msUpdated = 0
    foreach ($ms in $milestones) {
        $msDesc = "$($ms.description)`n`nRango estimado: $($ms.target_hours_range) (Planificado: $($ms.planned_hours) h)`nCriterio de salida: $($ms.exit_gate)"
        $exists = $existingMilestones.ContainsKey($ms.title)

        if ($DryRun) {
            if ($exists) {
                Write-Info "[DRY-RUN] [UPDATE] Milestone: $($ms.title)"
                $msUpdated++
            } else {
                Write-Info "[DRY-RUN] [CREATE] Milestone: $($ms.title)"
                $msCreated++
            }
        } else {
            if ($exists) {
                $msNum = $existingMilestones[$ms.title].number
                $null = Invoke-Gh -GhExe $ghExe -Arguments @(
                    "api", "--method", "PATCH", "repos/$repoFullName/milestones/$msNum",
                    "-f", "title=$($ms.title)",
                    "-f", "description=$msDesc"
                )
                $msUpdated++
            } else {
                $null = Invoke-Gh -GhExe $ghExe -Arguments @(
                    "api", "--method", "POST", "repos/$repoFullName/milestones",
                    "-f", "title=$($ms.title)",
                    "-f", "description=$msDesc"
                )
                $msCreated++
            }
        }
    }

    if ($DryRun) {
        Write-Info "[DRY-RUN] Milestones planificados: $msCreated a crear, $msUpdated a actualizar."
    } else {
        Write-Ok "Milestones sincronizados: $msCreated creados, $msUpdated actualizados."
    }

    # ==========================================================================
    # 6. Sincronizar Issues (idempotente por prefijo [EE-XXX])
    # ==========================================================================
    Write-Step "Sincronizando Issues ($($issues.Count) definidos)"

    $existingIssuesById = @{}
    $existingIssuesByTitle = @{}
    if ($isAuthenticated -and (-not $DryRun -or $hasOrigin)) {
        $issListRes = Invoke-Gh -GhExe $ghExe -Arguments @("issue", "list", "--repo", $repoFullName, "--state", "all", "--json", "number,title,url,state", "--limit", "500") -AllowFailure
        if (($issListRes.ExitCode -eq 0) -and (-not [string]::IsNullOrWhiteSpace($issListRes.Output))) {
            $parsedIssues = $issListRes.Output | ConvertFrom-Json
            foreach ($ei in @($parsedIssues)) {
                $existingIssuesByTitle[$ei.title] = $ei
                $prefix = Get-IssueIdPrefix -Title $ei.title
                if (-not [string]::IsNullOrWhiteSpace($prefix)) {
                    $existingIssuesById[$prefix] = $ei
                }
            }
        }
    }

    $syncedIssues = New-Object System.Collections.Generic.List[PSObject]
    $issCreated = 0
    $issUpdated = 0
    $issIdx = 0

    foreach ($iss in $issues) {
        $issIdx++
        $existing = $null
        if ($existingIssuesById.ContainsKey($iss.id)) {
            $existing = $existingIssuesById[$iss.id]
        } elseif ($existingIssuesByTitle.ContainsKey($iss.title)) {
            $existing = $existingIssuesByTitle[$iss.title]
        }

        $milestoneTitle = $iss.milestone
        if ($milestonesById.ContainsKey($iss.milestone)) {
            $milestoneTitle = $milestonesById[$iss.milestone].title
        }

        $bodyText = Build-IssueBody -Issue $iss -EpicsById $epicsById -FeaturesById $featuresById -SchemaVersion ([string]$backlog.schema_version)

        if ($DryRun) {
            $simulatedUrl = "https://github.com/$repoFullName/issues/$($iss.id)"
            if ($null -ne $existing) {
                $simulatedUrl = $existing.url
                $issUpdated++
            } else {
                $issCreated++
            }
            $syncedIssues.Add((New-Object PSObject -Property @{
                Issue = $iss
                Url   = $simulatedUrl
            }))
        } else {
            $tmpBody = Write-Utf8NoBomTempFile -Content $bodyText
            try {
                $issueUrl = ""
                if ($null -ne $existing) {
                    $editArgs = New-Object System.Collections.Generic.List[string]
                    $editArgs.Add("issue")
                    $editArgs.Add("edit")
                    $editArgs.Add([string]$existing.number)
                    $editArgs.Add("--repo")
                    $editArgs.Add($repoFullName)
                    $editArgs.Add("--title")
                    $editArgs.Add($iss.title)
                    $editArgs.Add("--body-file")
                    $editArgs.Add($tmpBody)
                    $editArgs.Add("--milestone")
                    $editArgs.Add($milestoneTitle)
                    foreach ($l in @($iss.labels)) {
                        $editArgs.Add("--add-label")
                        $editArgs.Add($l)
                    }
                    $null = Invoke-Gh -GhExe $ghExe -Arguments ($editArgs.ToArray())
                    $issueUrl = $existing.url
                    $issUpdated++
                } else {
                    $createArgs = New-Object System.Collections.Generic.List[string]
                    $createArgs.Add("issue")
                    $createArgs.Add("create")
                    $createArgs.Add("--repo")
                    $createArgs.Add($repoFullName)
                    $createArgs.Add("--title")
                    $createArgs.Add($iss.title)
                    $createArgs.Add("--body-file")
                    $createArgs.Add($tmpBody)
                    $createArgs.Add("--milestone")
                    $createArgs.Add($milestoneTitle)
                    foreach ($l in @($iss.labels)) {
                        $createArgs.Add("--label")
                        $createArgs.Add($l)
                    }
                    $createRes = Invoke-Gh -GhExe $ghExe -Arguments ($createArgs.ToArray())
                    $urlMatch = $createRes.Output -split "`n" | Where-Object { $_ -match "^https://" } | Select-Object -Last 1
                    if ($null -ne $urlMatch) {
                        $issueUrl = $urlMatch.Trim()
                    }
                    $issCreated++
                }

                $syncedIssues.Add((New-Object PSObject -Property @{
                    Issue = $iss
                    Url   = $issueUrl
                }))

                if (($issIdx % 10 -eq 0) -or ($issIdx -eq $issues.Count)) {
                    Write-Info "Progreso issues: $issIdx / $($issues.Count) ($issCreated creados, $issUpdated actualizados)..."
                }
            } finally {
                if (Test-Path $tmpBody) {
                    Remove-Item $tmpBody -Force -ErrorAction SilentlyContinue
                }
            }
        }
    }

    if ($DryRun) {
        Write-Info "[DRY-RUN] Issues planificados: $issCreated a crear, $issUpdated a actualizar (ejemplo cuerpo verificado para $($issues[0].id)..$($issues[$issues.Count - 1].id))."
    } else {
        Write-Ok "Issues sincronizados: $issCreated creados, $issUpdated actualizados."
    }

    # ==========================================================================
    # 7. Sincronizar GitHub Project v2, campos custom y vinculacion de items
    # ==========================================================================
    Write-Step "Sincronizando GitHub Project v2 ('$projectTitle')"

    $projectNumber = 0
    $projectId = ""
    $projectUrl = "https://github.com/users/$Owner/projects/<NEW>"

    if ($DryRun) {
        Write-Info "[DRY-RUN] Buscaría o crearía Project v2 '$projectTitle' bajo owner '$Owner'."
        Write-Info "[DRY-RUN] Vincularía el Project v2 a la pestaña Projects del repositorio: gh project link <N> --owner $Owner --repo $repoName"
        foreach ($pf in $projectFields) {
            if ($pf.data_type -eq "SINGLE_SELECT") {
                Write-Info "[DRY-RUN] Campo SINGLE_SELECT '$($pf.name)' con $($pf.options.Count) opciones."
            } else {
                Write-Info "[DRY-RUN] Campo $($pf.data_type) '$($pf.name)'."
            }
        }
        $statusPolicy = "solo en ítems nuevos (preserva tarjetas existentes)"
        if ($ResetStatus) {
            $statusPolicy = "en TODOS los ítems (-ResetStatus activo)"
        }
        Write-Info "[DRY-RUN] Vincularía $($syncedIssues.Count) issues al Project y asignaría Tipo, Feature, Sprint, Prioridad, Estimación, Story Points y Estado ($statusPolicy)."
    } else {
        $projListRes = Invoke-Gh -GhExe $ghExe -Arguments @("project", "list", "--owner", $Owner, "--format", "json", "--limit", "100")
        $projListObj = $projListRes.Output | ConvertFrom-Json
        $existingProj = $null
        if ($null -ne $projListObj.projects) {
            foreach ($p in @($projListObj.projects)) {
                if ($p.title -eq $projectTitle) {
                    $existingProj = $p
                    break
                }
            }
        }

        if ($null -ne $existingProj) {
            $projectNumber = [int]$existingProj.number
            $projectId = $existingProj.id
            $projectUrl = $existingProj.url
            Write-Ok "Project existente reutilizado (#$projectNumber): $projectUrl"
        } else {
            $createProjRes = Invoke-Gh -GhExe $ghExe -Arguments @("project", "create", "--owner", $Owner, "--title", $projectTitle, "--format", "json")
            $createdProj = $createProjRes.Output | ConvertFrom-Json
            $projectNumber = [int]$createdProj.number
            $projectId = $createdProj.id
            $projectUrl = $createdProj.url
            Write-Ok "Project creado (#$projectNumber): $projectUrl"
        }

        # Vincular Project v2 al repositorio (pestaña Projects) de forma idempotente
        $linkRes = Invoke-Gh -GhExe $ghExe -Arguments @("project", "link", [string]$projectNumber, "--owner", $Owner, "--repo", $repoName) -AllowFailure
        if ($linkRes.ExitCode -eq 0) {
            Write-Ok "Project #$projectNumber vinculado al repositorio '$repoFullName'."
        } elseif ($linkRes.Output -match "(?i)already linked") {
            Write-Info "Project #$projectNumber ya estaba vinculado al repositorio '$repoFullName'."
        } else {
            Write-Warn "No se pudo vincular Project #$projectNumber al repositorio '$repoFullName': $($linkRes.Output)"
        }

        # Listar campos actuales y crear los que falten
        $fieldListRes = Invoke-Gh -GhExe $ghExe -Arguments @("project", "field-list", [string]$projectNumber, "--owner", $Owner, "--limit", "100", "--format", "json")
        $fieldListObj = $fieldListRes.Output | ConvertFrom-Json
        $existingFieldsByName = @{}
        if ($null -ne $fieldListObj.fields) {
            foreach ($ef in @($fieldListObj.fields)) {
                $existingFieldsByName[$ef.name] = $ef
            }
        }

        foreach ($pf in $projectFields) {
            if (-not $existingFieldsByName.ContainsKey($pf.name)) {
                if ($pf.data_type -eq "SINGLE_SELECT") {
                    $optsCsv = ($pf.options -join ",")
                    $null = Invoke-Gh -GhExe $ghExe -Arguments @(
                        "project", "field-create", [string]$projectNumber,
                        "--owner", $Owner,
                        "--name", $pf.name,
                        "--data-type", "SINGLE_SELECT",
                        "--single-select-options", $optsCsv
                    )
                } else {
                    $null = Invoke-Gh -GhExe $ghExe -Arguments @(
                        "project", "field-create", [string]$projectNumber,
                        "--owner", $Owner,
                        "--name", $pf.name,
                        "--data-type", $pf.data_type
                    )
                }
                Write-Ok "Campo custom creado: '$($pf.name)' ($($pf.data_type))."
            } else {
                Write-Info "Campo existente reutilizado: '$($pf.name)'."
            }
        }

        # Releer campos con IDs de campo y opciones actualizados
        $fieldListRes = Invoke-Gh -GhExe $ghExe -Arguments @("project", "field-list", [string]$projectNumber, "--owner", $Owner, "--limit", "100", "--format", "json")
        $fieldListObj = $fieldListRes.Output | ConvertFrom-Json
        $fieldsMap = @{}
        foreach ($ef in @($fieldListObj.fields)) {
            $optMap = @{}
            if ($null -ne ($ef.PSObject.Properties["options"])) {
                foreach ($opt in @($ef.options)) {
                    $optMap[$opt.name] = $opt.id
                }
            }
            $fieldsMap[$ef.name] = New-Object PSObject -Property @{
                Id      = $ef.id
                Options = $optMap
            }
        }

        # Listar items ya presentes en el Project para evitar duplicados (seguro con DraftIssues bajo StrictMode)
        $itemListRes = Invoke-Gh -GhExe $ghExe -Arguments @("project", "item-list", [string]$projectNumber, "--owner", $Owner, "--limit", "500", "--format", "json")
        $itemListObj = $itemListRes.Output | ConvertFrom-Json
        $existingItemsByUrl = @{}
        if (($null -ne $itemListObj) -and ($null -ne $itemListObj.PSObject.Properties["items"]) -and ($null -ne $itemListObj.items)) {
            foreach ($it in @($itemListObj.items)) {
                $contentProp = $it.PSObject.Properties["content"]
                if (($null -ne $contentProp) -and ($null -ne $contentProp.Value)) {
                    $urlProp = $contentProp.Value.PSObject.Properties["url"]
                    if (($null -ne $urlProp) -and (-not [string]::IsNullOrWhiteSpace([string]$urlProp.Value))) {
                        $existingItemsByUrl[[string]$urlProp.Value] = $it.id
                    }
                }
            }
        }

        $hoursFieldDef = $projectFields | Where-Object { ($_.data_type -eq "NUMBER") -and ($_.unit -eq "hours") } | Select-Object -First 1
        $spFieldDef = $projectFields | Where-Object { ($_.data_type -eq "NUMBER") -and ($_.unit -eq "points") } | Select-Object -First 1
        $itemsAdded = 0
        $itemsUpdated = 0
        $projIdx = 0
        foreach ($entry in $syncedIssues) {
            $projIdx++
            $iss = $entry.Issue
            $issUrl = $entry.Url
            if ([string]::IsNullOrWhiteSpace($issUrl)) {
                Write-Warn "Issue $($iss.id) sin URL resuelta; omitiendo vinculación a Project."
                continue
            }

            $itemId = ""
            $isNewItem = $false
            if ($existingItemsByUrl.ContainsKey($issUrl)) {
                $itemId = $existingItemsByUrl[$issUrl]
                $itemsUpdated++
            } else {
                $addRes = Invoke-Gh -GhExe $ghExe -Arguments @("project", "item-add", [string]$projectNumber, "--owner", $Owner, "--url", $issUrl, "--format", "json")
                $addedObj = $addRes.Output | ConvertFrom-Json
                $itemId = $addedObj.id
                $isNewItem = $true
                $itemsAdded++
            }

            # Asignar campos SINGLE_SELECT (Tipo, Sprint y Prioridad siempre; Estado solo en items nuevos salvo -ResetStatus)
            $singleSelectPairs = New-Object System.Collections.Generic.List[hashtable]
            $singleSelectPairs.Add(@{ Field = "Tipo"; Value = $iss.work_item_type })
            $singleSelectPairs.Add(@{ Field = "Sprint"; Value = $iss.sprint })
            $singleSelectPairs.Add(@{ Field = "Prioridad"; Value = $iss.priority })
            if ($isNewItem -or $ResetStatus) {
                $singleSelectPairs.Add(@{ Field = "Estado"; Value = $iss.status })
            }

            foreach ($pair in $singleSelectPairs) {
                $fname = $pair.Field
                $fval = $pair.Value
                if ($fieldsMap.ContainsKey($fname) -and $fieldsMap[$fname].Options.ContainsKey($fval)) {
                    $null = Invoke-Gh -GhExe $ghExe -Arguments @(
                        "project", "item-edit",
                        "--id", $itemId,
                        "--project-id", $projectId,
                        "--field-id", $fieldsMap[$fname].Id,
                        "--single-select-option-id", $fieldsMap[$fname].Options[$fval]
                    )
                } else {
                    Write-Warn "Opción '$fval' no encontrada en campo '$fname' para $($iss.id)."
                }
            }

            # Asignar campo TEXT 'Feature'
            if ($fieldsMap.ContainsKey("Feature")) {
                $featText = $iss.feature_id
                if ($featuresById.ContainsKey($iss.feature_id)) {
                    $featText = $featuresById[$iss.feature_id].title
                }
                $null = Invoke-Gh -GhExe $ghExe -Arguments @(
                    "project", "item-edit",
                    "--id", $itemId,
                    "--project-id", $projectId,
                    "--field-id", $fieldsMap["Feature"].Id,
                    "--text", $featText
                )
            }

            # Asignar campos NUMBER (Estimacion en horas y Story Points)
            if (($null -ne $hoursFieldDef) -and ($fieldsMap.ContainsKey($hoursFieldDef.name))) {
                $hoursInvariant = [System.Convert]::ToString($iss.estimate_hours, [System.Globalization.CultureInfo]::InvariantCulture)
                $null = Invoke-Gh -GhExe $ghExe -Arguments @(
                    "project", "item-edit",
                    "--id", $itemId,
                    "--project-id", $projectId,
                    "--field-id", $fieldsMap[$hoursFieldDef.name].Id,
                    "--number", $hoursInvariant
                )
            }
            if (($null -ne $spFieldDef) -and ($fieldsMap.ContainsKey($spFieldDef.name))) {
                $spInvariant = [System.Convert]::ToString($iss.story_points, [System.Globalization.CultureInfo]::InvariantCulture)
                $null = Invoke-Gh -GhExe $ghExe -Arguments @(
                    "project", "item-edit",
                    "--id", $itemId,
                    "--project-id", $projectId,
                    "--field-id", $fieldsMap[$spFieldDef.name].Id,
                    "--number", $spInvariant
                )
            }

            if (($projIdx % 10 -eq 0) -or ($projIdx -eq $syncedIssues.Count)) {
                Write-Info "Progreso Project v2: $projIdx / $($syncedIssues.Count) ítems configurados..."
            }
        }

        Write-Ok "Items del Project sincronizados: $itemsAdded vinculados nuevos, $itemsUpdated actualizados."
    }

    # ==========================================================================
    # 8. Push de la rama local a origin
    # ==========================================================================
    Write-Step "Empujando rama '$currentBranch' hacia 'origin'"

    if ($DryRun) {
        Write-Info "[DRY-RUN] Ejecutaría: git push -u origin $currentBranch"
    } else {
        $prevErr = $ErrorActionPreference
        $ErrorActionPreference = "Continue"
        $pushOut = & git push -u origin $currentBranch 2>&1
        $pushExit = $LASTEXITCODE
        $ErrorActionPreference = $prevErr
        if ($pushExit -ne 0) {
            throw "Error ejecutando 'git push -u origin $currentBranch':`n$($pushOut -join "`n")"
        }
        Write-Ok "Rama '$currentBranch' sincronizada en origin."
    }

    # ==========================================================================
    # 9. Resumen final
    # ==========================================================================
    Write-Step "Resumen Final"
    Write-Ok "Repositorio: https://github.com/$repoFullName"
    Write-Ok "Project v2:  $projectUrl"
    Write-Ok "Totales:     $($labels.Count) labels | $($milestones.Count) milestones | $($issues.Count) issues"
} finally {
    Pop-Location
}
