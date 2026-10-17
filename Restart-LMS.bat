@echo off
REM Restarts CertForge LMS and proves the new code loaded.
REM Double-click this after any code change - it is the safe way to reload.
REM (Do not use "schtasks /end" alone: it can leave node running the OLD code.)
cd /d "%~dp0"
echo Restarting CertForge LMS...
echo.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0tools\restart-lms.ps1"
echo.
pause
