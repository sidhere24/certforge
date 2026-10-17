@echo off
setlocal EnableExtensions
cd /d "%~dp0"
title CertForge - Build every exam

REM ---------------------------------------------------------------
REM  Builds every exam in data\content-queue.json, one after another.
REM
REM  It does not stop when the day's tokens run out. It waits - minutes
REM  for a per-minute limit, until midnight Pacific for a daily one -
REM  and starts again by itself. If this window is closed, or the
REM  machine restarts, running it again continues where it left off.
REM
REM  Double-click to run. To stop it, close the window (progress is
REM  saved after every lesson, so nothing is lost).
REM
REM  It only writes into the project. It does not send anything to
REM  GitHub; the separate auto-save task does that.
REM ---------------------------------------------------------------

set "NODE=C:\Program Files\nodejs\node.exe"
if not exist "%NODE%" set "NODE=node"

REM  Seconds to wait between model calls. A small pause makes a free
REM  daily quota last all day instead of being spent in an hour.
if not defined CONTENT_PACE set "CONTENT_PACE=2"

REM  Run automatically at logon? See tools\install-service.ps1.
set "UNATTENDED="
if /i "%~1"=="--unattended" set "UNATTENDED=1"

REM ---- the API key --------------------------------------------------------
REM  Stored in data\, which is deliberately never sent to GitHub.
set "KEYFILE=%CD%\data\gemini-key.txt"
if not "%GEMINI_API_KEY%"=="" goto HAVEKEY
if not exist "%KEYFILE%" goto NEEDKEY
set /p GEMINI_API_KEY=<"%KEYFILE%"
if not "%GEMINI_API_KEY%"=="" goto HAVEKEY

:NEEDKEY
if defined UNATTENDED (
  echo   No API key found, so nothing was started.
  echo   Put the key in this file:  %KEYFILE%
  echo   Or set GEMINI_API_KEY. Exiting quietly, so the scheduled task does not
  echo   keep restarting itself.
  exit /b 0
)
echo.
echo   This writes study content with a model, so it needs an API key.
echo   A free Gemini key works:  https://aistudio.google.com/apikey
echo.
set "NEWKEY="
set /p "NEWKEY=  Paste the key and press Enter (or just Enter to stop): "
if not defined NEWKEY goto NOKEY
>"%KEYFILE%" echo %NEWKEY%
echo   Saved to %KEYFILE%
echo   That folder is never sent to GitHub, so the key stays on this machine.
set "GEMINI_API_KEY=%NEWKEY%"

:HAVEKEY
if "%UNATTENDED%"=="" (
  echo.
  echo   Building every exam. This runs for days, not minutes.
  echo   Close this window to stop; run it again to continue.
  echo.
)

REM  Make the queue if it is not there yet, so this always has something to do -
REM  otherwise the scheduled task would restart itself every 60 seconds forever.
if not exist "data\content-queue.json" (
  echo   No queue yet, so building one from the exams in the app.
  "%NODE%" tools\init-content-queue.mjs
  if errorlevel 1 goto QUEUEFAIL
)

:LOOP
echo.
echo   [%DATE% %TIME%] starting a run
"%NODE%" tools\generate-content.mjs --until-done --import --pace=%CONTENT_PACE%
set "RC=%ERRORLEVEL%"
if "%RC%"=="0" goto FINISHED
if "%RC%"=="2" goto QUEUEFAIL

echo.
echo   [%DATE% %TIME%] the runner stopped (code %RC%).
echo   A rate limit does not cause this - the runner waits those out itself.
echo   This is for a crash, a restart, or the window being closed.
echo   Trying again in 60 seconds.
timeout /t 60 /nobreak >nul
goto LOOP

:FINISHED
echo.
echo   Every exam in the queue has been built.
echo.
"%NODE%" tools\content-queue-status.mjs
if defined UNATTENDED exit /b 0
echo.
pause
exit /b 0

:NOKEY
echo.
echo   No key entered, so nothing was started.
echo.
pause
exit /b 2

:QUEUEFAIL
echo.
echo   Could not work out which exams to build, so nothing was started.
echo   Check that the project folder still has its seed\courses folder, then run:
echo     "%NODE%" tools\init-content-queue.mjs
echo.
pause
exit /b 2
