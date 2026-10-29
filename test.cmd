@echo off
REM CertForge Test Runner
REM Runs smoke tests, security tests, and first-run tests
echo ===================================================
echo [1/3] Running CertForge LMS smoke tests...
echo ===================================================
node tools/smoke.mjs %*
if %ERRORLEVEL% NEQ 0 exit /b %ERRORLEVEL%

echo.
echo ===================================================
echo [2/3] Running CertForge LMS security checks...
echo ===================================================
node tools/security.mjs %*
if %ERRORLEVEL% NEQ 0 exit /b %ERRORLEVEL%

echo.
echo ===================================================
echo [3/3] Running CertForge LMS first-run account check...
echo ===================================================
node tools/first-run.mjs %*
if %ERRORLEVEL% NEQ 0 exit /b %ERRORLEVEL%

echo.
echo ===================================================
echo ALL CERTFORGE LMS TEST SUITES PASSED!
echo ===================================================
