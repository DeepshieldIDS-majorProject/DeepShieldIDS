@echo off
title DeepShieldIDS - Unified Application Launcher
echo ======================================================================
echo           DeepShieldIDS - AI Network Intrusion Detection System
echo                      Unified Service Launcher
echo ======================================================================
echo.
echo [INFO] Launching FastAPI backend and React frontend in separate windows...
echo [INFO] This ensures server logs and error messages remain clearly visible.
echo.

cd /d "%~dp0"

:: Start backend in separate titled command window
start "DeepShieldIDS - FastAPI Backend (Port 8000)" cmd /k call "%~dp0start_backend.bat"

:: Brief delay to allow backend to bind port
timeout /t 3 /nobreak >nul

:: Start frontend in separate titled command window
start "DeepShieldIDS - React Dashboard (Port 5173)" cmd /k call "%~dp0start_frontend.bat"

echo.
echo ======================================================================
echo DeepShieldIDS Services Initiated:
echo   - Backend API:    http://127.0.0.1:8000
echo   - API Swagger UI: http://127.0.0.1:8000/docs
echo   - Frontend UI:    http://localhost:5173
echo.
echo Both services are running in their respective command windows.
echo To stop a service, close its command window or press Ctrl+C in it.
echo ======================================================================
echo.
pause
