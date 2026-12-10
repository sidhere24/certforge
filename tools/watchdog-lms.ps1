# CertForge LMS watchdog.
#
# The main service task runs a supervisor loop (service-lms.cmd) that restarts
# node if it crashes. But that loop only helps while the wrapper itself is
# alive: if the wrapper is interrupted (Ctrl+C in its console, the console
# window being closed, a session ending) it exits *cleanly*, so the task goes to
# "Ready" and Windows' restart-on-failure setting never fires. The site then
# stays down silently.
#
# This script is meant to run on a short schedule (every 5 minutes). It does
# nothing at all while the site answers /healthz, and otherwise clears whatever
# is stuck on the port and restarts the service task.
#
# Registered by tools\install-service.ps1 as the task "CertForgeLMSWatchdog".

$ErrorActionPreference = 'Continue'

$proj = Split-Path -Parent $PSScriptRoot
$task = 'CertForgeLMS'
$url  = 'http://127.0.0.1:3000/healthz'
$log  = Join-Path $proj 'logs\watchdog.log'

# Manual pause (e.g. during a proctored session): while data\.watchdog-paused
# exists every run exits immediately. Delete the file to resume.
if (Test-Path (Join-Path $proj 'data\.watchdog-paused')) { exit 0 }

if (-not (Test-Path (Split-Path -Parent $log))) { New-Item -ItemType Directory -Path (Split-Path -Parent $log) -Force | Out-Null }

function Write-WatchdogLog([string]$message) {
  $stamp = Get-Date -Format 'yyyy-MM-dd HH:mm:ss'
  Add-Content -Path $log -Value "[$stamp] $message" -Encoding utf8
}

# Rotate logs bigger than 10 MB at the start of each run: keep one previous
# generation, everything stays on disk, nothing is truncated silently mid-run.
foreach ($name in @('watchdog.log', 'service.log')) {
  $f = Join-Path $proj "logs\$name"
  try {
    if ((Test-Path $f) -and ((Get-Item $f).Length -gt 10MB)) {
      Move-Item -Path $f -Destination "$f.1" -Force
    }
  } catch { Write-WatchdogLog "log rotation failed for $name : $($_.Exception.Message)" }
}

# Optional crash alarm: set LMS_ALERT_WEBHOOK to any webhook that accepts a
# Slack-ish { text } payload (Slack, Discord, a generic relay). No secret is
# embedded here; the value lives in the environment of the account that runs
# the scheduled task, or in the task's settings. A missing webhook is not an
# error - the watchdog just stays quiet.
function Send-Alert([string]$message) {
  $webhook = [Environment]::GetEnvironmentVariable('LMS_ALERT_WEBHOOK', 'Machine')
  if (-not $webhook) { $webhook = [Environment]::GetEnvironmentVariable('LMS_ALERT_WEBHOOK', 'User') }
  if (-not $webhook) { $webhook = $env:LMS_ALERT_WEBHOOK }
  if (-not $webhook) { return }
  try {
    Invoke-WebRequest -Uri $webhook -Method Post -ContentType 'application/json' `
      -Body (@{ text = "[CertForge] $message" } | ConvertTo-Json -Compress) `
      -TimeoutSec 5 -UseBasicParsing | Out-Null
    Write-WatchdogLog "alert sent: $message"
  } catch {
    Write-WatchdogLog "alert webhook failed: $($_.Exception.Message)"
  }
}

function Test-Health {
  try {
    $r = Invoke-WebRequest $url -UseBasicParsing -TimeoutSec 8
    return ($r.StatusCode -eq 200)
  } catch {
    return $false
  }
}

# Give the server a couple of chances before deciding it is really down, so a
# brief restart (the supervisor takes ~5s) does not trigger a second recovery.
for ($i = 0; $i -lt 3; $i++) {
  if (Test-Health) { exit 0 }
  Start-Sleep -Seconds 4
}
if (Test-Health) { exit 0 }

Write-WatchdogLog 'health check failed - recovering'
Send-Alert 'health check failed - recovering (restarting service)'

# Clear anything still holding the port (a wedged node process, a half-started
# listener) so the restarted task can bind. Only the port owner is touched.
$owners = @(Get-NetTCPConnection -LocalPort 3000 -State Listen -ErrorAction SilentlyContinue |
            Select-Object -ExpandProperty OwningProcess -Unique)
foreach ($p in $owners) {
  if ($p) {
    Write-WatchdogLog "stopping stale listener PID $p"
    Stop-Process -Id $p -Force -ErrorAction SilentlyContinue
  }
}
if ($owners.Count -gt 0) { Start-Sleep -Seconds 2 }

try {
  Start-ScheduledTask -TaskName $task
  Write-WatchdogLog "started scheduled task '$task'"
} catch {
  Write-WatchdogLog "could not start task '$task': $($_.Exception.Message.Trim())"
  Send-Alert "could not restart '$task': $($_.Exception.Message.Trim())"
  exit 1
}

Start-Sleep -Seconds 7
if (Test-Health) {
  Write-WatchdogLog 'recovered: /healthz is answering again'
  Send-Alert 'recovered: the site is answering /healthz again after an outage'
  exit 0
}

Write-WatchdogLog 'STILL DOWN after restart - check logs\service.log'
Send-Alert 'STILL DOWN after restart - check logs\service.log'
exit 1
