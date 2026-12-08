@echo off
title DeepShieldIDS - FastAPI Backend
echo ======================================================================
echo           DeepShieldIDS - AI Network Intrusion Detection System
echo                      Starting FastAPI Backend Service
echo ======================================================================
echo.

:: Navigate to project root directory
cd /d "%~dp0"

:: Check and activate virtual environment if present
if exist "%~dp0.venv\Scripts\activate.bat" (
    echo [INFO] Activating virtual environment (.venv)...
    call "%~dp0.venv\Scripts\activate.bat"
) else if exist "%~dp0venv\Scripts\activate.bat" (
    echo [INFO] Activating virtual environment (venv)...
    call "%~dp0venv\Scripts\activate.bat"
) else (
    echo [INFO] No local venv found. Using active system Python environment.
)

:: Verify python is available
python --version >nul 2>&1
if %ERRORLEVEL% neq 0 (
    echo [ERROR] Python is not found in PATH!
    echo Please install Python 3.9+ and add it to your system PATH.
    echo.
    pause
    exit /b 1
)

echo [INFO] Python version:
python --version
echo.
echo [INFO] Launching Uvicorn ASGI server on http://127.0.0.1:8000 ...
echo [INFO] API Documentation will be available at: http://127.0.0.1:8000/docs
echo [INFO] Press Ctrl+C in this window to stop the server.
echo.

python -m uvicorn src.api:app --host 127.0.0.1 --port 8000

if %ERRORLEVEL% neq 0 (
    echo.
    echo [ERROR] FastAPI backend terminated with an error (Exit Code: %ERRORLEVEL%).
    echo Please verify that all dependencies in requirements.txt are installed:
    echo   pip install -r requirements.txt
    echo.
    pause
    exit /b %ERRORLEVEL%
)
