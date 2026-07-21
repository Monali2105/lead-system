@echo off
setlocal enabledelayedexpansion
title LeadFlow CRM Installer & Runner

echo ========================================================
echo       LeadFlow CRM Auto-Setup and Execution Tool
echo ========================================================
echo.
echo [INFO] This script will check for required third-party dependencies.
echo        If backend\vendor or frontend\node_modules folders are missing,
echo        they will be downloaded and installed automatically.
echo.

:: 1. Locate PHP Executable
set PHP_CMD=php
where php >nul 2>nul
if %errorlevel% neq 0 (
    if exist "C:\xampp\php\php.exe" (
        set PHP_CMD="C:\xampp\php\php.exe"
    ) else if exist "D:\xampp\php\php.exe" (
        set PHP_CMD="D:\xampp\php\php.exe"
    ) else (
        echo [ERROR] PHP executable was not found on your system.
        echo Please install PHP or ensure it is added to your environment variables (PATH).
        echo.
        pause
        exit /b 1
    )
)
echo [OK] Using PHP: %PHP_CMD%

:: 2. Check Node/NPM
where npm >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Node.js/NPM was not found. Please install Node.js from https://nodejs.org/
    echo.
    pause
    exit /b 1
)
echo [OK] NPM found.

:: 3. Configure Backend Environment
if not exist "backend\.env" (
    echo [SETUP] Creating backend .env from template...
    copy "backend\.env.example" "backend\.env" >nul
    echo [IMPORTANT] Created backend\.env. Please open it and configure DB_DATABASE, DB_USERNAME, DB_PASSWORD if needed.
)

:: 4. Install Composer dependencies
if not exist "backend\vendor" (
    echo [SETUP] Installing backend Composer dependencies (this might take a few minutes)...
    if exist "composer.phar" (
        %PHP_CMD% "composer.phar" install --no-scripts --no-interaction --working-dir=backend
    ) else (
        where composer >nul 2>nul
        if %errorlevel% equ 0 (
            composer install --no-scripts --no-interaction --working-dir=backend
        ) else (
            echo [ERROR] composer.phar not found in root, and global composer command is missing.
            pause
            exit /b 1
        )
    )
)

:: 5. Install NPM dependencies
if not exist "frontend\node_modules" (
    echo [SETUP] Installing frontend node packages (this might take a few minutes)...
    cd frontend && npm install && cd ..
)

:: 6. Setup Laravel Keys & Links
cd backend
:: Check if APP_KEY is empty in .env
findstr /C:"APP_KEY=" .env >nul
if %errorlevel% equ 0 (
    for /f "tokens=2 delims==" %%i in ('findstr /C:"APP_KEY=" .env') do set KEY_VAL=%%i
    if "!KEY_VAL!"=="" (
        echo [SETUP] Generating application encryption key...
        %PHP_CMD% artisan key:generate
    )
) else (
    echo [SETUP] Generating application encryption key...
    %PHP_CMD% artisan key:generate
)

:: Link storage if link doesn't exist
if not exist "public\storage" (
    echo [SETUP] Linking public storage directory...
    %PHP_CMD% artisan storage:link
)
cd ..

:: 7. Database Migration Prompt
echo.
set /p MIGRATE="Do you want to run database migrations and seed demo leads/users? (y/n): "
if /i "%MIGRATE%"=="y" (
    echo [SETUP] Running database migrations and seeding data...
    cd backend
    %PHP_CMD% artisan migrate:fresh --seed --force
    cd ..
)

echo.
echo ========================================================
echo   Starting LeadFlow CRM services...
echo ========================================================
echo.

:: Launch Backend Server
start "LeadFlow CRM Backend Server" cmd /k "cd backend && %PHP_CMD% artisan serve --host=127.0.0.1 --port=8000"

:: Launch Frontend Server
start "LeadFlow CRM Frontend Server" cmd /k "cd frontend && npm run dev"

echo.
echo [SUCCESS] Both servers are starting up in separate terminal windows!
echo - Frontend URL: http://localhost:5173
echo - Backend URL:  http://127.0.0.1:8000
echo.
pause
