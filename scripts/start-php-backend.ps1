# scripts/start-php-backend.ps1 — reliable local PHP dev server startup
# Detects XAMPP PHP, verifies port 8000, starts php -S localhost:8000 -t backend
param(
    [int]$Port = 8000,
    [string]$BindHost = "0.0.0.0"
)
$ErrorActionPreference = "Stop"
$projectRoot = Split-Path -Parent $PSScriptRoot
$backendDir = Join-Path $projectRoot "backend"
$phpCandidates = @(
    "C:\xampp\php\php.exe",
    "C:\php\php.exe",
    (Get-Command php -ErrorAction SilentlyContinue | Select-Object -ExpandProperty Source)
) | Where-Object { $_ -and (Test-Path $_) } | Select-Object -Unique

if (-not $phpCandidates) {
    Write-Host "[FAIL] PHP not found. Install XAMPP or add php to PATH." -ForegroundColor Red
    exit 1
}
$phpExe = $phpCandidates[0]
Write-Host "[INFO] Using PHP: $phpExe" -ForegroundColor Cyan
& $phpExe -v | Select-Object -First 1 | Write-Host

# Check port availability
$listening = netstat -ano | Select-String ":$Port "
if ($listening) {
    $procId = ($listening | ForEach-Object { ($_ -split '\s+')[-1] } | Select-Object -First 1)
    try {
        $proc = Get-Process -Id $procId -ErrorAction Stop
        if ($proc.ProcessName -eq "php") {
            Write-Host "[INFO] PHP already running on ${BindHost}:$Port (PID $procId)" -ForegroundColor Green
            Write-Host "Health: http://${BindHost}:$Port/api/health.php"
            # Quick health probe
            try { $r = Invoke-WebRequest -Uri "http://${BindHost}:$Port/api/health.php" -UseBasicParsing -TimeoutSec 3; Write-Host "[PASS] Health: $($r.Content.Substring(0,300))" -ForegroundColor Green } catch { Write-Host "[WARN] Health probe failed: $($_.Exception.Message)" -ForegroundColor Yellow }
            exit 0
        } else {
            Write-Host "[WARN] Port $Port occupied by PID $procId ($($proc.ProcessName)). Freeing..." -ForegroundColor Yellow
        }
    } catch {}
}

# Verify backend dir exists
if (-not (Test-Path $backendDir)) { Write-Host "[FAIL] Backend dir not found: $backendDir" -ForegroundColor Red; exit 1 }

# Check .env exists
if (-not (Test-Path (Join-Path $backendDir ".env"))) { Write-Host "[WARN] backend/.env missing" -ForegroundColor Yellow }

Write-Host "[INFO] Starting PHP dev server on ${BindHost}:$Port (docroot: $backendDir)" -ForegroundColor Cyan
Write-Host "Command: `"$phpExe`" -S ${BindHost}:$Port (working dir: $backendDir)" -ForegroundColor DarkGray
# Start detached - use WorkingDirectory to handle spaces in path (D:\IT Company\...)
$proc = Start-Process -FilePath $phpExe -ArgumentList "-S", "${BindHost}:$Port" -WorkingDirectory $backendDir -WindowStyle Normal -PassThru
Start-Sleep -Seconds 3
$healthUrl = "http://${BindHost}:$Port/api/health.php"
Write-Host "Backend URL: http://${BindHost}:$Port" -ForegroundColor Green
Write-Host "Health check: $healthUrl" -ForegroundColor Green
try {
    $r = Invoke-WebRequest -Uri $healthUrl -UseBasicParsing -TimeoutSec 5
    Write-Host "[PASS] Health: $($r.StatusCode) $($r.Content.Substring(0,400))" -ForegroundColor Green
} catch {
    Write-Host "[FAIL] Health probe failed after start: $($_.Exception.Message)" -ForegroundColor Red
    Write-Host "Check PHP terminal for errors. Port maybe blocked or .env missing." -ForegroundColor Yellow
    exit 1
}
Write-Host "[DONE] PHP backend running. Keep this window open. Close to stop server." -ForegroundColor Green
