@echo off
REM VarunStore E-commerce Launcher for Windows
REM This script starts both the backend server and frontend Angular app

echo ========================================
echo Starting VarunStore E-commerce Application
echo ========================================
echo.

REM Get the directory where this script is located
set "DIR=%~dp0"
cd /d "%DIR%"

REM Start the backend server
echo Starting Backend Server (Port 5001)...
cd server

REM Check if node_modules exists, if not run npm install
if not exist "node_modules\" (
    echo Installing backend dependencies (first time setup)...
    call npm install
)

REM Start server in a new window
start "VarunStore Backend" cmd /k "node server.js"
timeout /t 5 /nobreak > nul

echo Backend server started!
echo.

REM Start the Angular frontend
echo Starting Frontend Application (Port 4200)...
cd ..\client

REM Check if node_modules exists, if not run npm install
if not exist "node_modules\" (
    echo Installing frontend dependencies (first time setup)...
    call npm install
)

REM Start Angular in a new window
start "VarunStore Frontend" cmd /k "npm start"

echo Frontend server starting...
echo.
echo ========================================
echo VarunStore is launching!
echo ========================================
echo.
echo Backend API:  http://localhost:5001/api
echo Frontend UI:  http://localhost:4200
echo.
echo Waiting for Angular to compile (30 seconds)...
timeout /t 30 /nobreak > nul

REM Open the browser
echo Opening browser...
start http://localhost:4200

echo.
echo Application is ready!
echo.
echo Close the server windows to stop the application.
echo ========================================

pause
