@echo off
REM ========================================
REM Community Discussion Forum - Startup Script
REM ========================================
REM This script automates the startup process for the forum application.
REM It will:
REM 1. Check if Node.js is installed
REM 2. Install dependencies if needed
REM 3. Start the development server
REM 4. Open the application in your default browser

echo ========================================
echo Community Discussion Forum
echo ========================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    echo.
    pause
    exit /b 1
)

echo [OK] Node.js is installed
node --version
echo.

REM Check if node_modules exists
if not exist "node_modules\" (
    echo [INFO] Installing dependencies... This may take a few minutes.
    echo.
    call npm install
    if %ERRORLEVEL% NEQ 0 (
        echo [ERROR] Failed to install dependencies!
        echo.
        pause
        exit /b 1
    )
    echo.
    echo [OK] Dependencies installed successfully!
) else (
    echo [OK] Dependencies already installed
)

echo.
echo ========================================
echo Starting the application...
echo ========================================
echo.
echo The application will open in your default browser.
echo Press Ctrl+C to stop the server.
echo.

REM Start the development server
REM The BROWSER=default ensures the browser opens automatically
set BROWSER=default
call npm start

pause
