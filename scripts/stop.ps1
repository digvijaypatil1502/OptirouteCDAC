$ErrorActionPreference = 'Stop'
$projectRoot = Split-Path -Parent $PSScriptRoot
Push-Location $projectRoot
try {
    Write-Host 'Stopping OptiRoute containers. Named MySQL data volume is preserved.'
    docker compose stop
    if ($LASTEXITCODE -ne 0) { throw "docker compose stop failed with exit code $LASTEXITCODE" }
} finally { Pop-Location }
