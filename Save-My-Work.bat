@echo off
setlocal
cd /d "%~dp0"
title CertForge - Save my work

REM ---------------------------------------------------------------
REM  ONE DOUBLE-CLICK SAVES EVERYTHING.
REM    step 1 - safety copy into your OneDrive folder
REM    step 2 - commit the code and content
REM    step 3 - upload to your private GitHub repository
REM  See SAVE_WORK.md if anything asks you to sign in.
REM ---------------------------------------------------------------

echo ==========================================================
echo    SAVING YOUR CERTFORGE WORK
echo ==========================================================
echo.

echo [1 of 3]  Cloud copy to OneDrive ...
call "%~dp0Backup-Now.bat" silent
echo.

where git >nul 2>nul
if errorlevel 1 goto NOGIT

echo [2 of 3]  Packing your changes ...
if not exist ".git" goto FIRSTINIT

git add -A
git commit -q -m "Save" >nul 2>nul
goto REMOTE

:FIRSTINIT
echo            first run - creating the local repository
git init -b main >nul
git config user.name "%USERNAME%"
git config user.email "%USERNAME%@users.noreply.github.com"
git add -A
git commit -q -m "First save" >nul 2>nul
goto REMOTE

:REMOTE
echo [3 of 3]  Uploading to GitHub ...
git remote get-url origin >nul 2>nul
if not errorlevel 1 goto PUSH

echo.
echo   No GitHub address is set up yet.
echo   Open your repository on github.com, click the green
echo   "Code" button, and copy the address. It looks like:
echo.
echo       https://github.com/yourname/certforge.git
echo.
set "REPOURL="
set /p "REPOURL=  Paste it here, then press Enter: "
if "%REPOURL%"=="" goto NOPUSH
git remote add origin "%REPOURL%"
echo.

:PUSH
git push -u origin main
if errorlevel 1 goto PUSHFAIL

echo.
echo ==========================================================
echo    DONE - your work is saved online.
echo ==========================================================
echo.
pause
exit /b 0

:NOGIT
echo [2 of 3]  skipped - Git is not installed yet.
echo [3 of 3]  skipped - nothing to upload yet.
echo.
echo ==========================================================
echo    Your work IS saved - see step 1 above.
echo    To also save it on GitHub, install Git first.
echo    Open SAVE_WORK.md and follow Step 1.
echo ==========================================================
echo.
pause
exit /b 0

:NOPUSH
echo.
echo   No address entered, so nothing was uploaded.
echo   The OneDrive copy above is still safe.
echo.
pause
exit /b 0

:PUSHFAIL
echo.
echo ==========================================================
echo    The upload did not finish.
echo.
echo    Most likely causes:
echo      - You were asked to sign in to GitHub. Sign in,
echo        then double-click this file again.
echo      - The repository was created WITH a README.
echo        It must be created EMPTY (see SAVE_WORK.md).
echo.
echo    Your work is safe on this laptop and in OneDrive
echo    either way.
echo ==========================================================
echo.
pause
exit /b 1
