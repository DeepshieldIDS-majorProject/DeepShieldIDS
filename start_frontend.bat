@echo off
title DeepShieldIDS - React Dashboard
echo ======================================================================
echo           DeepShieldIDS - AI Network Intrusion Detection System
echo                      Starting React + Vite Frontend
echo ======================================================================
echo.

:: Navigate to frontend directory
cd /d "%~dp0frontend"

:: Verify node_modules exists
if not exist "node_modules\" (
    echo [ERROR] Frontend dependencies are missing (node_modules directory not found)!
    echo.
    echo Please install dependencies manually by running:
    echo   cd frontend
    echo   npm install
    echo.
    pause
    exit /b 1
)

:: Verify npm is available
npm --version >nul 2>&1
if %ERRORLEVEL% neq 0 (
    echo [ERROR] Node.js / npm is not found in PATH!
    echo Please install Node.js (v18+) from https://nodejs.org/ and add it to PATH.
    echo.
    pause
    exit /b 1
)

echo [INFO] Node.js and npm detected:
npm --version
echo.
echo [INFO] Starting Vite development server on http://localhost:5173 ...
echo [INFO] Press Ctrl+C in this window to stop the frontend.
echo.

npm run dev

if %ERRORLEVEL% neq 0 (
    echo.
    echo [ERROR] Frontend server failed to start or terminated unexpectedly (Exit Code: %ERRORLEVEL%).
    echo.
    pause
    exit /b %ERRORLEVEL%
)
