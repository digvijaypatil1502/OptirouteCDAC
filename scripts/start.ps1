param(
    [switch]$Build,
    [switch]$Detached
)
$ErrorActionPreference = 'Stop'
$projectRoot = Split-Path -Parent $PSScriptRoot
Push-Location $projectRoot
try {
    if (-not (Get-Command docker -ErrorAction SilentlyContinue)) { throw 'Docker CLI was not found. Install/start Docker Desktop, then retry.' }
    docker info | Out-Null
    if ($LASTEXITCODE -ne 0) { throw 'Docker is unavailable. Start Docker Desktop, then retry.' }
    $composeArgs = @('compose', 'up')
    if ($Build) { $composeArgs += '--build' }
    if ($Detached) { $composeArgs += '--detach' }
    & docker @composeArgs
    if ($LASTEXITCODE -ne 0) { throw "docker compose failed with exit code $LASTEXITCODE" }
} finally { Pop-Location }
