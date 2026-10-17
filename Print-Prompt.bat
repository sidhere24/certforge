@echo off
setlocal
cd /d "%~dp0"
title CertForge - Make a ready-to-paste prompt

REM ---------------------------------------------------------------
REM  Makes a ready-to-paste prompt file for ONE exam.
REM
REM  The prompt document holds {{EXAM_CODE}}, {{EXAM_NAME}} and
REM  friends as placeholders. This fills all of them in from the
REM  exam code you type, so the model never receives an empty
REM  template (which it cannot act on, and must not guess at).
REM
REM  Double-click this file. Nothing is sent anywhere; it only
REM  writes a text file and opens it for you to copy.
REM ---------------------------------------------------------------

set "NODE=C:\Program Files\nodejs\node.exe"
if not exist "%NODE%" set "NODE=node"

echo.
echo   This makes a ready-to-paste prompt for ONE exam.
echo   The exam code, name, vendor and question count are filled in for you.
echo.

set "CODE="
set /p "CODE=  Exam code (e.g. SC-300, SAA-C03, MS-102): "
if not defined CODE goto NOCODE

echo.
echo   Which chat will you paste it into?
echo     1 = Gemini
echo     2 = another model (ChatGPT, Claude, DeepSeek, ...)
set "WHICH="
set /p "WHICH=  Type 1 or 2 [1]: "
if not defined WHICH set "WHICH=1"

set "BLOCK=RESEARCH PROMPT (Gemini)"
if "%WHICH%"=="2" set "BLOCK=RESEARCH PROMPT (other models)"

set "OUT=research\READY-%CODE%-paste-me.txt"

"%NODE%" tools\generate-content.mjs --prompt=docs\RESEARCH_CRAWL_PROMPT.md --prompt-block="%BLOCK%" --exams "%CODE%" --print-prompt --out="%OUT%"
if errorlevel 1 goto FAIL

echo.
echo   Ready. Open this file, select all, copy, and paste it into the chat
echo   as ONE message - nothing before it, nothing after it.
echo.
echo   %CD%\%OUT%
echo.
REM  NOOPEN=1 keeps the window from stealing focus, for scripted runs and tests.
if not defined NOOPEN start "" notepad "%OUT%"
pause
exit /b 0

:NOCODE
echo.
echo   No exam code typed, so nothing was made. Run it again and type one.
echo.
pause
exit /b 1

:FAIL
echo.
echo   That did not work. Check the message just above.
echo   The exam code should be letters, digits and dashes - AZ-900, SC-300, CCNA.
echo.
pause
exit /b 1
