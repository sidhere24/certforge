@echo off
REM CertForge LMS supervisor. This is what the "CertForgeLMS" scheduled task runs.
REM It keeps the server alive: if node ever stops or crashes, it restarts it
REM within a few seconds, and logs everything to logs\service.log.
cd /d "%~dp0"
if not exist "logs" mkdir "logs"

:loop
echo [%date% %time%] starting server >> "logs\service.log"
"C:\Program Files\nodejs\node.exe" server.js >> "logs\service.log" 2>&1
echo [%date% %time%] server stopped (code %errorlevel%) - restarting in 5s >> "logs\service.log"
timeout /t 5 /nobreak >nul
goto loop
