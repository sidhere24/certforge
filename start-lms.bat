@echo off
REM CertForge LMS starter - double-click this and the site comes back up.
REM It starts the background service (never a window that can be closed by mistake).
schtasks /run /tn "CertForgeLMS" >nul 2>&1
echo Starting CertForge LMS...
echo Opening http://127.0.0.1:3000 in a few seconds.
timeout /t 5 /nobreak >nul
start "" "http://127.0.0.1:3000"
