@echo off
setlocal EnableExtensions
title GitHub Project Manager

:menu
cls
echo ==========================================
echo         GitHub Project Manager
echo ==========================================
echo.
echo [1] Build Project
echo [2] Commit and Push
echo [3] Build, Commit and Push
echo [4] Exit
echo.
set /p "choice=Select an option: "

if "%choice%"=="1" goto build
if "%choice%"=="2" goto push
if "%choice%"=="3" goto both
if "%choice%"=="4" goto end

echo Invalid choice!
pause
goto menu


:build
cls
echo ==========================================
echo Building Project...
echo ==========================================
echo.

call npm run build

if errorlevel 1 (
    echo ERROR: Build failed!
    pause
    goto menu
)

echo.
echo Build completed successfully!
pause
goto menu


:both
cls
echo ==========================================
echo Building Project...
echo ==========================================
echo.

call npm run build

if errorlevel 1 (
    echo ERROR: Build failed!
    pause
    goto menu
)

goto push


:push
cls
call :GetTimestamp

echo ==========================================
echo GitHub Project Manager
echo ==========================================
echo.

echo Repository:
cd

echo.
echo Git executable:
where git

echo.
echo Current branch:
git branch --show-current

echo.
echo ==========================================
echo STEP 1: Fetching remote changes
echo ==========================================

git fetch origin

if errorlevel 1 goto failed

echo.
echo ==========================================
echo STEP 2: Synchronizing local branch
echo ==========================================

git pull --rebase origin main

if errorlevel 1 (
    echo.
    echo Rebase failed. Resolve the issue before continuing.
    echo Use git rebase --abort to cancel if necessary.
    pause
    goto menu
)

echo.
echo ==========================================
echo STEP 3: Checking changes
echo ==========================================

git add .

if errorlevel 1 goto failed

git diff --cached --quiet

if not errorlevel 1 (
    echo No changes detected.
    goto push_remote
)

echo.
echo Committing changes...
echo Commit message: %COMMIT_MSG%

git commit -m "%COMMIT_MSG%"

if errorlevel 1 goto failed


:push_remote
echo.
echo ==========================================
echo STEP 4: Pushing to GitHub
echo ==========================================

git push origin main

if errorlevel 1 goto failed

echo.
echo ==========================================
echo SUCCESS: Push completed!
echo ==========================================

pause
goto menu


:failed
echo.
echo ==========================================
echo ERROR: Git operation failed!
echo ==========================================
echo.
echo Review the Git error messages above.
pause
goto menu


:GetTimestamp
for /f "delims=" %%i in ('powershell -NoProfile -Command "Get-Date -Format 'MM-dd-yyyy hh:mm tt'"') do (
    set "COMMIT_MSG=%%i"
)
exit /b


:end
echo.
echo Goodbye!
pause
exit /b