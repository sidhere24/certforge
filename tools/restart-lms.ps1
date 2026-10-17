# Restarts CertForge LMS and PROVES the new code actually loaded.
#
# Use this after changing any code. Do NOT use "schtasks /end" on its own:
#
#   schtasks /end kills the cmd.exe wrapper but leaves node ORPHANED. The orphan
#   keeps answering /healthz with the OLD code, so the site looks perfectly
#   healthy while your change is not running, and the newly started server dies
#   with EADDRINUSE.
#
# This script stops the task, clears the port, starts the task, and then compares
# the /healthz "started" stamp before and after. If the stamp changed, a new
# process is serving and the current code is live. If it did not change, it says
# so plainly instead of pretending the restart worked.
#
# Run by Restart-LMS.bat, or directly from a PowerShell prompt.

$ErrorActionPreference = 'Continue'

$task = 'CertForgeLMS'
$url  = 'http://127.0.0.1:3000/healthz'

function Get-Identity {
  try {
    return (Invoke-WebRequest $url -UseBasicParsing -TimeoutSec 5).Content
  } catch {
    return 'not running'
  }
}

$before = Get-Identity
Write-Host "  before : $before"

schtasks /end /tn $task 2>&1 | Out-Null

# Do not trust schtasks /end to clean up: it kills the cmd.exe wrapper but leaves
# node orphaned, and that orphan holds logs\service.log open, which makes the next
# supervisor silently unable to log or start anything. clear-stale.ps1 removes both
# the port owner and any leftover server, and it is the same script the supervisor
# itself runs, so there is only one place that knows how to clean up.
& (Join-Path $PSScriptRoot 'clear-stale.ps1')

schtasks /run /tn $task 2>&1 | Out-Null

$after = 'not running'
for ($i = 0; $i -lt 40; $i++) {
  Start-Sleep -Milliseconds 500
  $after = Get-Identity
  if ($after -ne 'not running') { break }
}

Write-Host "  after  : $after"
Write-Host ''

if ($after -eq 'not running') {
  Write-Host '  FAILED - the site did not come back up. Check logs\service.log.' -ForegroundColor Red
  exit 1
}

if ($after -eq $before) {
  Write-Host '  NOT RESTARTED - the same process is still serving, so the code change is NOT live.' -ForegroundColor Red
  exit 1
}

Write-Host '  OK - a new process is serving, so the current code is live.' -ForegroundColor Green
exit 0
