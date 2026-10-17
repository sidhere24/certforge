@echo off
setlocal
cd /d "%~dp0"
title CertForge - Backup now

REM ---------------------------------------------------------------
REM  Makes a safety copy of the project in your OneDrive folder.
REM  Needs no accounts, no Git. Works today.
REM  Double-click this file, or run it from Save-My-Work.bat
REM ---------------------------------------------------------------

set "NODE=C:\Program Files\nodejs\node.exe"
if not exist "%NODE%" set "NODE=node"

set "DEST=%USERPROFILE%\OneDrive\CertForge-Backups"
if not exist "%USERPROFILE%\OneDrive" set "DEST=%USERPROFILE%\CertForge-Backups"
if not exist "%DEST%" mkdir "%DEST%"

echo.
echo   Copying a safety copy to:
echo   %DEST%
echo.

REM ---- 1. a consistent snapshot of the database ----
"%NODE%" tools\backup.mjs "%DEST%"
if errorlevel 1 echo   [!] The database snapshot failed. Is the database at data\lms.db ?

REM ---- 2. an archive of the code, content and docs ----
for /f "delims=" %%i in ('powershell -NoProfile -Command "Get-Date -Format yyyy-MM-dd_HHmm"') do set "STAMP=%%i"
where tar >nul 2>nul
if errorlevel 1 goto NOTAR
tar -czf "%DEST%\code-%STAMP%.tar.gz" --exclude=./data --exclude=./backups --exclude=./logs --exclude=./preview --exclude=./.git -C . .
if errorlevel 1 echo   [!] The code archive failed.
goto PRUNE

:NOTAR
echo   [!] tar.exe is missing, so the code archive was skipped.
echo       The database snapshot above still worked.

:PRUNE
REM ---- 3. stop the folder growing forever ----
for /f "skip=30 delims=" %%F in ('dir /b /o-d "%DEST%\lms-*.db" 2^>nul') do del /q "%DEST%\%%F"
for /f "skip=20 delims=" %%F in ('dir /b /o-d "%DEST%\code-*.tar.gz" 2^>nul') do del /q "%DEST%\%%F"

echo.
echo   Backup finished.
echo.
if /i "%~1"=="silent" exit /b 0
pause
exit /b 0
