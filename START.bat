@echo off
REM AgentFlow Website - Quick Start Script (Windows)

echo.
echo ╔═══════════════════════════════════════════════════════════════╗
echo ║                                                               ║
echo ║  🚀 AgentFlow Website - Quick Start                          ║
echo ║                                                               ║
echo ║  This script will install dependencies and start the dev     ║
echo ║  server on http://localhost:3000                             ║
echo ║                                                               ║
echo ╚═══════════════════════════════════════════════════════════════╝
echo.

REM Check if node_modules exists
if not exist node_modules (
    echo 📦 Installing dependencies...
    echo.
    call npm install
    if errorlevel 1 (
        echo ❌ npm install failed
        pause
        exit /b 1
    )
    echo ✅ Dependencies installed successfully!
    echo.
) else (
    echo ✅ Dependencies already installed
    echo.
)

echo 🚀 Starting development server...
echo.
echo ⏳ Server will start in a moment...
echo.
echo 📍 URL: http://localhost:3000
echo 📍 You can stop the server with Ctrl+C
echo.

call npm run dev
