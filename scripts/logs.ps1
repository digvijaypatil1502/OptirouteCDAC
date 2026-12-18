param([string]$Service = '')
$ErrorActionPreference = 'Stop'
$projectRoot = Split-Path -Parent $PSScriptRoot
Push-Location $projectRoot
try {
    $composeArgs = @('compose', 'logs', '--follow', '--tail', '100')
    if ($Service) { $composeArgs += $Service }
    & docker @composeArgs
    if ($LASTEXITCODE -ne 0) { throw "docker compose logs failed with exit code $LASTEXITCODE" }
} finally { Pop-Location }
