@echo off
REM CertForge LMS supervisor. This is what the "CertForgeLMS" scheduled task runs.
REM It keeps the server alive: if node ever stops or crashes, it restarts it
REM within a few seconds, and logs everything to logs\service.log.
cd /d "%~dp0"
if not exist "logs" mkdir "logs"

REM A previous run can leave node ORPHANED: stopping this task kills the cmd wrapper
REM but not the node child, and the orphan keeps serving STALE code while still
REM answering /healthz.
REM
REM Worse: node INHERITS this script's stdout/stderr redirect, so the orphan holds
REM logs\service.log open. cmd's ">>" cannot append to a file another process has
REM open, so a new supervisor's redirects FAIL - and a failed redirect makes cmd
REM SKIP that line entirely, including the one that starts node. The supervisor then
REM sits there silently doing nothing forever.
REM
REM That is why clearing leftovers logs to its OWN file: it must run even while the
REM orphan still holds the service log. Once the orphan is killed the service log
REM becomes writable again and everything below works normally.
:loop
REM Clear leftovers BEFORE EVERY start, not just before the first one. When node
REM crashed because an orphan still held the port, the old supervisor simply
REM restarted into the same EADDRINUSE every five seconds - 713 of them in the
REM log. Clearing on each pass makes the restart actually work.
powershell -NoProfile -ExecutionPolicy Bypass -File "tools\clear-stale.ps1" >> "logs\clear-stale.log" 2>&1
echo [%date% %time%] starting server >> "logs\service.log"
"C:\Program Files\nodejs\node.exe" server.js >> "logs\service.log" 2>&1
echo [%date% %time%] server stopped (code %errorlevel%) - restarting in 5s >> "logs\service.log"
timeout /t 5 /nobreak >nul
goto loop
