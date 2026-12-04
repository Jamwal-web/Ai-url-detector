@echo off
title PhishGuard AI - Local Launcher
set "PY_EXE=python"
if exist "%LOCALAPPDATA%\Python\bin\python.exe" set "PY_EXE=%LOCALAPPDATA%\Python\bin\python.exe"

echo Starting PhishGuard AI Python ML Inference Service (Port 8000)...
start "PhishGuard ML Service" cmd /k "cd /d %~dp0ml-service && "%PY_EXE%" -m uvicorn app:app --host 127.0.0.1 --port 8000"

timeout /t 3 /nobreak >nul

echo Starting PhishGuard AI Next.js Frontend (Port 3000)...
start "PhishGuard Web App" cmd /k "cd /d %~dp0 && npm.cmd run dev"

echo.
echo PhishGuard AI is starting:
echo   Web Dashboard: http://localhost:3000
echo   ML API Health: http://127.0.0.1:8000/health
pause
