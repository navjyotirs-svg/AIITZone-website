# start-dev.ps1 — unified local dev startup (MySQL + PHP + Next.js) per §8
param(
    [switch]$SkipPhp,
    [switch]$SkipNext
)
$ErrorActionPreference = "Continue"
$projectRoot = $PSScriptRoot
Write-Host "=== NGSPL Local Dev Startup ===" -ForegroundColor Cyan
Write-Host "Project: $projectRoot" -ForegroundColor DarkGray

# 1. MariaDB/MySQL
Write-Host "`n[1/4] Checking MariaDB/MySQL..." -ForegroundColor Yellow
$mySqlRunning = $false
try {
    & "C:\xampp\mysql\bin\mysql.exe" -u root -e "SELECT 1" 2>$null | Out-Null
    if ($LASTEXITCODE -eq 0) { $mySqlRunning = $true }
} catch {}
if (-not $mySqlRunning) {
    Write-Host "  MySQL not responding, attempting to start..." -ForegroundColor Yellow
    # Try via mysqld detach
    $mysqld = "C:\xampp\mysql\bin\mysqld.exe"
    $myIni = "C:\xampp\mysql\bin\my.ini"
    if (Test-Path $mysqld) {
        Start-Process -FilePath $mysqld -ArgumentList "--defaults-file=`"$myIni`"" -WindowStyle Hidden
        Start-Sleep -Seconds 5
        try { & "C:\xampp\mysql\bin\mysql.exe" -u root -e "SELECT 1" 2>$null | Out-Null; $mySqlRunning = ($LASTEXITCODE -eq 0) } catch {}
    }
}
if ($mySqlRunning) { Write-Host "  [PASS] MySQL running" -ForegroundColor Green } else { Write-Host "  [FAIL] MySQL not reachable — start XAMPP manually" -ForegroundColor Red }

# 2. PHP backend :8000
if (-not $SkipPhp) {
    Write-Host "`n[2/4] Starting PHP backend :8000..." -ForegroundColor Yellow
    $phpScript = Join-Path $projectRoot "scripts\start-php-backend.ps1"
    if (Test-Path $phpScript) {
        # Run in new window so it stays alive
        Start-Process -FilePath "powershell.exe" -ArgumentList "-ExecutionPolicy Bypass -File `"$phpScript`"" -WindowStyle Normal
        Start-Sleep -Seconds 4
        Write-Host "  PHP backend launch requested (check new window)" -ForegroundColor Green
    } else {
        Write-Host "  start-php-backend.ps1 not found" -ForegroundColor Red
    }
} else { Write-Host "`n[2/4] Skip PHP" -ForegroundColor DarkGray }

# 3. Validate CORS / env
Write-Host "`n[3/4] Validating env..." -ForegroundColor Yellow
$backendEnv = Join-Path $projectRoot "backend\.env"
if (Test-Path $backendEnv) { Get-Content $backendEnv | Select-String "DEV_ALLOWED_ORIGINS|FRONTEND_URL|NEXT_PUBLIC_API" | ForEach-Object { Write-Host "  $_" -ForegroundColor DarkGray } }
$frontendEnv = Join-Path $projectRoot ".env.local"
if (Test-Path $frontendEnv) { Get-Content $frontendEnv | Select-String "NEXT_PUBLIC_API" | ForEach-Object { Write-Host "  .env.local: $_" -ForegroundColor DarkGray } }

# 4. Next.js
if (-not $SkipNext) {
    Write-Host "`n[4/4] Starting Next.js (npm run dev)..." -ForegroundColor Yellow
    Write-Host "  Next will auto-pick 3000 (or 3001 if occupied). Check terminal for actual port." -ForegroundColor Cyan
    # Start in new window
    Start-Process -FilePath "cmd.exe" -ArgumentList "/k", "npm run dev" -WorkingDirectory $projectRoot -WindowStyle Normal
    Write-Host "  Next.js launch requested (check new window for port)" -ForegroundColor Green
} else { Write-Host "`n[4/4] Skip Next" -ForegroundColor DarkGray }

# 5. Health check (after short delay)
Write-Host "`n[5/5] Health check (waiting 6s for services)..." -ForegroundColor Yellow
Start-Sleep -Seconds 6
try {
    $php = & "C:\xampp\php\php.exe" "$projectRoot\scripts\payment-health-check.php" 2>&1 | Out-String
    Write-Host $php
} catch { Write-Host "  health check failed: $_" -ForegroundColor Yellow }

Write-Host "`n=== Dev Startup Complete ===" -ForegroundColor Green
Write-Host "Frontend: http://localhost:3000 (or :3001 if 3000 busy) — see Next window" -ForegroundColor Cyan
Write-Host "Backend:  http://localhost:8000/api/health.php" -ForegroundColor Cyan
Write-Host "Checkout: http://localhost:3000/checkout?product=hrms-digital-gatepass" -ForegroundColor Cyan
Write-Host "          http://localhost:3001/checkout?product=hrms-digital-gatepass (if 3001)" -ForegroundColor Cyan
Write-Host "`nIf you changed .env.local, restart Next.js." -ForegroundColor Yellow
