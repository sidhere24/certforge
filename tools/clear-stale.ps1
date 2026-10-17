# Clears anything left over from a previous run, before the supervisor starts node.
#
# Two things are cleaned, and both matter:
#
#   1. The process holding the LMS port.
#      Stopping the "CertForgeLMS" task kills the cmd.exe wrapper but can leave node
#      ORPHANED. The orphan keeps serving STALE code while still answering /healthz,
#      so a health check cannot tell you that your change is not running.
#
#   2. Any leftover `node server.js` process.
#      A running server INHERITS the supervisor's stdout redirect, so it holds
#      logs\service.log open - and cmd's ">>" cannot append to a file another process
#      holds. A failed redirect makes cmd SKIP that line, including the one that
#      starts node, so the supervisor would sit there silently doing nothing forever.
#      Cleaning (2) covers a server that is alive but not listening on the port.
#
# Both checks are matched tightly, so nothing unrelated can ever be affected.
#
# Called by service-lms.cmd before it starts node, and by tools\restart-lms.ps1.

param([int]$Port = 3000)

$ErrorActionPreference = 'Continue'

$cleared = 0

# --- 1. whatever is listening on the port ------------------------------------
$owners = @(
  Get-NetTCPConnection -LocalPort $Port -State Listen -ErrorAction SilentlyContinue |
    Select-Object -ExpandProperty OwningProcess -Unique
)

foreach ($owner in $owners) {
  if (-not $owner) { continue }
  try {
    $proc = Get-Process -Id $owner -ErrorAction Stop
    Write-Output "[clear-stale] stopping PID $owner ($($proc.ProcessName)) holding port $Port"
    Stop-Process -Id $owner -Force -ErrorAction Stop
    $cleared++
  } catch {
    Write-Output "[clear-stale] could not stop PID $owner`: $($_.Exception.Message.Trim())"
  }
}

# --- 2. any leftover server process ------------------------------------------
$leftovers = @(
  Get-CimInstance Win32_Process -Filter "Name='node.exe'" -ErrorAction SilentlyContinue |
    Where-Object { $_.CommandLine -match 'server\.js' }
)

foreach ($proc in $leftovers) {
  if ($owners -contains $proc.ProcessId) { continue }   # already handled above
  Write-Output "[clear-stale] stopping leftover node PID $($proc.ProcessId) (it holds the service log)"
  Stop-Process -Id $proc.ProcessId -Force -ErrorAction SilentlyContinue
  $cleared++
}

if ($cleared -eq 0) {
  Write-Output "[clear-stale] nothing stale: port $Port free, no leftover server"
  exit 0
}

Start-Sleep -Seconds 2
Write-Output "[clear-stale] cleared $cleared stale process(es)"
