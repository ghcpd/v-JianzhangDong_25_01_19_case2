@echo off
REM =============================================================================
REM Community Discussion Forum - Startup Script
REM =============================================================================
REM This script installs dependencies and starts the development server.
REM It will automatically open the browser to view the application.
REM 
REM Prerequisites:
REM - Node.js (version 14.x or higher) must be installed
REM - npm must be available in PATH
REM =============================================================================

echo.
echo =====================================================
echo   Community Discussion Forum - Startup
echo =====================================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% neq 0 (
    echo [ERROR] Node.js is not installed or not in PATH.
    echo Please install Node.js from https://nodejs.org/
    echo.
    pause
    exit /b 1
)

REM Display Node.js version
echo [INFO] Node.js version:
node --version
echo.

REM Check if npm is installed
where npm >nul 2>nul
if %ERRORLEVEL% neq 0 (
    echo [ERROR] npm is not installed or not in PATH.
    echo Please install npm (it comes with Node.js).
    echo.
    pause
    exit /b 1
)

REM Display npm version
echo [INFO] npm version:
npm --version
echo.

REM Check if node_modules exists
if not exist "node_modules\" (
    echo [INFO] Installing dependencies...
    echo This may take a few minutes on first run.
    echo.
    npm install
    if %ERRORLEVEL% neq 0 (
        echo.
        echo [ERROR] Failed to install dependencies.
        echo Please check the error messages above.
        echo.
        pause
        exit /b 1
    )
    echo.
    echo [SUCCESS] Dependencies installed successfully!
    echo.
) else (
    echo [INFO] Dependencies already installed.
    echo.
)

echo [INFO] Starting development server on port 3001...
echo.
echo The browser will open automatically at http://localhost:3001
echo Press Ctrl+C to stop the server.
echo.
echo =====================================================
echo.

REM Set port to 3001 and start the development server
set PORT=3001
npm start
