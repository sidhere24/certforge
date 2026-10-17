@echo off
setlocal
cd /d "%~dp0"
title CertForge - Auto-save

REM ---------------------------------------------------------------
REM  Saves only what has actually changed.
REM    - code and content  -> git commit (and push, once GitHub is set up)
REM    - database          -> a snapshot into OneDrive, at most every 10 min
REM  Runs automatically every few minutes; safe to double-click any time.
REM ---------------------------------------------------------------

set "NODE=C:\Program Files\nodejs\node.exe"
if not exist "%NODE%" set "NODE=node"

"%NODE%" tools\autosave.mjs

if /i "%~1"=="silent" exit /b 0
echo.
echo   (nothing above means nothing had changed)
echo.
pause
exit /b 0
