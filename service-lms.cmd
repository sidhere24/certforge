@echo off
REM CertForge LMS supervisor. This is what the "CertForgeLMS" scheduled task runs.
REM It keeps the server alive: if node ever stops or crashes, it restarts it
REM within a few seconds, and logs everything to logs\service.log.
cd /d "%~dp0"
if not exist "logs" mkdir "logs"

REM A previous run can leave node ORPHANED: stopping this task kills the cmd wrapper
REM but not the node child, and the orphan keeps serving STALE code while still
REM answering /healthz. Clear the port once before starting, so the newest code
REM always wins the bind instead of looping on EADDRINUSE forever.
powershell -NoProfile -ExecutionPolicy Bypass -File "tools\clear-port.ps1" >> "logs\service.log" 2>&1

:loop
echo [%date% %time%] starting server >> "logs\service.log"
"C:\Program Files\nodejs\node.exe" server.js >> "logs\service.log" 2>&1
echo [%date% %time%] server stopped (code %errorlevel%) - restarting in 5s >> "logs\service.log"
timeout /t 5 /nobreak >nul
goto loop
