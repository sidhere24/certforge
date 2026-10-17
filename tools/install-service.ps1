# Installs / repairs the CertForge LMS background service as a Windows Scheduled Task.
# Run from anywhere:  powershell -ExecutionPolicy Bypass -File tools\install-service.ps1
# Safe to re-run: it removes the old task first, then registers a fresh, robust one.

$ErrorActionPreference = 'Stop'
$proj = Split-Path -Parent $PSScriptRoot            # project root (parent of tools\)
$user = "$env:USERDOMAIN\$env:USERNAME"
$task = 'CertForgeLMS'

Write-Host "Project : $proj"
Write-Host "User    : $user"

# 1. Stop and remove any previous task so we never run two copies.
Stop-ScheduledTask   -TaskName $task -ErrorAction SilentlyContinue
Unregister-ScheduledTask -TaskName $task -Confirm:$false -ErrorAction SilentlyContinue

# 2. Stop whatever is currently holding port 3000 (the foreground copy that dies
#    with its window). Only the port owner is touched - never all node processes.
$owners = @(Get-NetTCPConnection -LocalPort 3000 -State Listen -ErrorAction SilentlyContinue |
            Select-Object -ExpandProperty OwningProcess -Unique)
foreach ($p in $owners) {
  if ($p) { Write-Host "Stopping old server (PID $p)"; Stop-Process -Id $p -Force -ErrorAction SilentlyContinue }
}
Start-Sleep -Seconds 2

# 3. Action = run the logging wrapper.
$action = New-ScheduledTaskAction -Execute 'cmd.exe' -Argument '/c service-lms.cmd' -WorkingDirectory $proj

# 4. Triggers = at logon (always) and at startup (if permitted).
$triggers = @(New-ScheduledTaskTrigger -AtLogOn -User $user)
try { $triggers += New-ScheduledTaskTrigger -AtStartup } catch { Write-Host "AtStartup trigger not permitted; will start at logon." }

# 5. Robust settings: restart on crash, no time limit, never run two copies.
$settings = New-ScheduledTaskSettingsSet -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries `
  -StartWhenAvailable -RestartCount 999 -RestartInterval (New-TimeSpan -Minutes 1) `
  -ExecutionTimeLimit ([TimeSpan]::Zero) -MultipleInstances IgnoreNew

# 6. Register the task with the default (current-user, interactive) token.
#    A standard non-admin account is allowed to create this; custom principals
#    (S4U / run-while-logged-off) require elevation, so we don't use one.
$registered = $false
try {
  Register-ScheduledTask -TaskName $task -Action $action -Trigger $triggers `
    -Settings $settings -Description 'CertForge LMS (background server)' -Force | Out-Null
  $registered = $true
  Write-Host "Registered (logon + startup triggers)."
} catch {
  Write-Host "Two-trigger registration failed ($($_.Exception.Message.Trim())); using logon trigger only."
}
if (-not $registered) {
  Register-ScheduledTask -TaskName $task -Action $action `
    -Trigger (New-ScheduledTaskTrigger -AtLogOn -User $user) `
    -Settings $settings -Description 'CertForge LMS (background server)' -Force | Out-Null
  Write-Host "Registered (logon trigger)."
}

# 7. Watchdog: restart the service if its wrapper ever dies *cleanly*.
#    service-lms.cmd keeps node alive, but if the wrapper itself is interrupted
#    (Ctrl+C, console closed) it exits with code 0, the task goes to "Ready", and
#    Windows' restart-on-failure never fires - the site then stays down silently.
#    This task polls /healthz every 5 minutes and recovers it.
$wdTask   = 'CertForgeLMSWatchdog'
$wdScript = Join-Path $proj 'tools\watchdog-lms.ps1'
Stop-ScheduledTask      -TaskName $wdTask -ErrorAction SilentlyContinue
Unregister-ScheduledTask -TaskName $wdTask -Confirm:$false -ErrorAction SilentlyContinue

$wdAction = New-ScheduledTaskAction -Execute 'powershell.exe' `
  -Argument ('-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File "{0}"' -f $wdScript) `
  -WorkingDirectory $proj

$wdTrigger = New-ScheduledTaskTrigger -Once -At (Get-Date).AddMinutes(1)
$wdTrigger.Repetition = (New-ScheduledTaskTrigger -Once -At (Get-Date) `
  -RepetitionInterval (New-TimeSpan -Minutes 5) `
  -RepetitionDuration (New-TimeSpan -Days 3650)).Repetition

$wdSettings = New-ScheduledTaskSettingsSet -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries `
  -StartWhenAvailable -MultipleInstances IgnoreNew -ExecutionTimeLimit (New-TimeSpan -Minutes 10)

try {
  Register-ScheduledTask -TaskName $wdTask -Action $wdAction -Trigger $wdTrigger `
    -Settings $wdSettings -Description 'CertForge LMS watchdog (restarts the service if it stops)' -Force | Out-Null
  $rep = (Get-ScheduledTask -TaskName $wdTask).Triggers[0].Repetition.Interval
  Write-Host "Registered watchdog task '$wdTask' (every 5 minutes; interval readback: $rep)."
} catch {
  Write-Host "Watchdog registration failed: $($_.Exception.Message.Trim())"
}

# 7b. Auto-save: commit code changes and snapshot the database every 5 minutes.
#     Change-detecting, so when nothing has changed it exits almost immediately.
#     Without this, a fresh clone would have the server and the watchdog but no
#     saving, which is the one thing the user asked never to have to think about.
$asTask   = 'CertForgeAutoSave'
$asScript = Join-Path $proj 'tools\autosave.mjs'
Stop-ScheduledTask       -TaskName $asTask -ErrorAction SilentlyContinue
Unregister-ScheduledTask -TaskName $asTask -Confirm:$false -ErrorAction SilentlyContinue

$nodeExe = (Get-Command node.exe -ErrorAction SilentlyContinue).Source
if (-not $nodeExe) { $nodeExe = 'C:\Program Files\nodejs\node.exe' }

$asAction = New-ScheduledTaskAction -Execute 'powershell.exe' `
  -Argument ('-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -Command "& ''{0}'' ''{1}''"' -f $nodeExe, $asScript) `
  -WorkingDirectory $proj

$asTrigger = New-ScheduledTaskTrigger -Once -At (Get-Date).AddMinutes(1)
$asTrigger.Repetition = (New-ScheduledTaskTrigger -Once -At (Get-Date) `
  -RepetitionInterval (New-TimeSpan -Minutes 5) `
  -RepetitionDuration (New-TimeSpan -Days 3650)).Repetition

try {
  Register-ScheduledTask -TaskName $asTask -Action $asAction -Trigger $asTrigger `
    -Settings $wdSettings -Description 'CertForge LMS auto-save (commits code, snapshots the database)' -Force | Out-Null
  $rep = (Get-ScheduledTask -TaskName $asTask).Triggers[0].Repetition.Interval
  Write-Host "Registered auto-save task '$asTask' (every 5 minutes; interval readback: $rep)."
} catch {
  Write-Host "Auto-save registration failed: $($_.Exception.Message.Trim())"
}

# 7c. Content build: work through the exam queue in the background, waiting out rate
#     limits instead of stopping when the day's tokens run out. Registered at logon, so
#     it survives a restart; harmless when it is doing nothing, because it exits at once
#     when there is no API key or when the queue is already complete.
$cbTask   = 'CertForgeContentBuild'
$cbScript = Join-Path $proj 'Build-All-Content.bat'
Stop-ScheduledTask       -TaskName $cbTask -ErrorAction SilentlyContinue
Unregister-ScheduledTask -TaskName $cbTask -Confirm:$false -ErrorAction SilentlyContinue

$cbAction = New-ScheduledTaskAction -Execute 'cmd.exe' `
  -Argument ('/c "{0}" --unattended' -f $cbScript) `
  -WorkingDirectory $proj

$cbTrigger = New-ScheduledTaskTrigger -AtLogOn -User $user

# A multi-day run needs no time limit, and only one run at a time. Restarting on failure
# is the backstop for a crash; the script also restarts itself after 60 seconds.
$cbSettings = New-ScheduledTaskSettingsSet -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries `
  -StartWhenAvailable -RestartCount 999 -RestartInterval (New-TimeSpan -Minutes 5) `
  -ExecutionTimeLimit ([TimeSpan]::Zero) -MultipleInstances IgnoreNew

try {
  Register-ScheduledTask -TaskName $cbTask -Action $cbAction -Trigger $cbTrigger `
    -Settings $cbSettings -Description 'CertForge content build (works through the exam queue, waits out rate limits)' -Force | Out-Null
  Write-Host "Registered content-build task '$cbTask' (at logon; runs only when a queue and an API key exist)."
} catch {
  Write-Host "Content-build task registration failed: $($_.Exception.Message.Trim())"
}

# 8. Remove any duplicate startup-folder shortcut so only one instance can start.
$lnk = Join-Path $env:APPDATA 'Microsoft\Windows\Start Menu\Programs\Startup\CertForgeLMS.lnk'
if (Test-Path $lnk) { Remove-Item $lnk -Force; Write-Host "Removed duplicate startup shortcut." }

# 9. Start it now and verify.
Start-ScheduledTask -TaskName $task
Start-Sleep -Seconds 5

$t    = Get-ScheduledTask -TaskName $task
$info = Get-ScheduledTaskInfo -TaskName $task
$lt   = (Get-ScheduledTask -TaskName $task).Principal.LogonType
Write-Host "Task state      : $($t.State)"
Write-Host "Logon type      : $lt"
Write-Host "Last task result: $($info.LastTaskResult)"
try {
  $code = (Invoke-WebRequest 'http://127.0.0.1:3000/healthz' -UseBasicParsing -TimeoutSec 5).StatusCode
  Write-Host "Health check    : $code  OK"
} catch {
  Write-Host "Health check    : DOWN  ($($_.Exception.Message))"
  Write-Host "See logs\service.log for details."
}
