@echo off
setlocal
cd /d "%~dp0"
title CertForge - Make a ready-to-paste prompt

REM ---------------------------------------------------------------
REM  Makes a ready-to-paste prompt file.
REM
REM   Option 1/2 = ONE exam, researched first. The prompt holds
REM   {{EXAM_CODE}}, {{EXAM_NAME}} and friends as placeholders;
REM   this fills all of them in from the exam code you type, so the
REM   model never receives an empty template (which it cannot act
REM   on, and must not guess at).
REM
REM   Option 3 = exam after exam. The header is filled with the first
REM   exam still to build, and the running order inside the prompt is
REM   the rest of the queue (data/content-queue.json), each exam with
REM   its slug. The model then walks the queue by itself.
REM
REM  Double-click this file. Nothing is sent anywhere; it only
REM  writes a text file and opens it for you to copy.
REM ---------------------------------------------------------------

set "NODE=C:\Program Files\nodejs\node.exe"
if not exist "%NODE%" set "NODE=node"

echo.
echo   What do you want to make?
echo.
echo     1 = one exam, researched first - Gemini
echo     2 = one exam, researched first - ChatGPT, Claude, DeepSeek, ...
echo     3 = exam after exam - works down your whole queue, one word per turn
echo.
set "WHAT="
set /p "WHAT=  Type 1, 2 or 3 [1]: "
if not defined WHAT set "WHAT=1"

if "%WHAT%"=="3" goto CAMPAIGN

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
goto DONE

:CAMPAIGN
REM  No exam code is needed here. The header is filled with the first exam still to build,
REM  and the running order inside the prompt is the rest of the queue.
set "OUT=research\READY-EXAM-AFTER-EXAM-paste-me.txt"
"%NODE%" tools\generate-content.mjs --prompt=docs\EXAM_AFTER_EXAM_PROMPT.md --prompt-block="EXAM AFTER EXAM (all models)" --print-prompt --out="%OUT%"
if errorlevel 1 goto FAIL

:DONE
echo.
echo   Ready. Open this file, select all, copy, and paste it into the chat
echo   as ONE message - nothing before it, nothing after it.
echo.
if "%WHAT%"=="3" echo   Then reply "continue" after each lesson. It moves to the next exam by itself.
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
