# Clears whatever process is listening on the LMS port.
#
# Why this file exists:
#
#   The "CertForgeLMS" task runs service-lms.cmd, which starts node as a CHILD
#   process. Stopping the task (schtasks /end, Task Scheduler "End", or a logoff)
#   kills the cmd wrapper but can leave node ORPHANED. That orphan keeps answering
#   /healthz on the port, so:
#
#     - every health check passes while the site serves STALE code, and
#     - a freshly started server dies with EADDRINUSE and retries forever.
#
#   service-lms.cmd calls this before it starts node, so the newest code always
#   wins the bind. Only the process that actually owns the port is touched.

param([int]$Port = 3000)

$ErrorActionPreference = 'Continue'

$owners = @(
  Get-NetTCPConnection -LocalPort $Port -State Listen -ErrorAction SilentlyContinue |
    Select-Object -ExpandProperty OwningProcess -Unique
)

if ($owners.Count -eq 0) {
  Write-Output "[clear-port] port $Port is free"
  exit 0
}

foreach ($owner in $owners) {
  if (-not $owner) { continue }
  try {
    $proc = Get-Process -Id $owner -ErrorAction Stop
    Write-Output "[clear-port] stopping PID $owner ($($proc.ProcessName)) holding port $Port"
    Stop-Process -Id $owner -Force -ErrorAction Stop
  } catch {
    Write-Output "[clear-port] could not stop PID $owner`: $($_.Exception.Message.Trim())"
  }
}

Start-Sleep -Seconds 2
Write-Output "[clear-port] port $Port cleared"
