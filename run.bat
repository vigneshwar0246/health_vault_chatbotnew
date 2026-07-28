@echo off
title HealthVault AI - Glassmorphic Health Assistant
cd /d "%~dp0"

echo ============================================
echo  HealthVault AI - Glassmorphic Health Assistant
echo ============================================
echo.

:: Check for Node.js
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Node.js is not installed or not in PATH.
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)
echo [OK] Node.js found: 
node --version

:: Check for npm
where npm >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] npm is not found.
    pause
    exit /b 1
)
echo [OK] npm found: 
call npm --version
echo.

:: Check for .env file
if not exist ".env" (
    echo [WARN] .env file not found.
    echo Creating .env from example...
    if exist ".env.example" (
        copy ".env.example" ".env" >nul
        echo [OK] Created .env from .env.example
    ) else (
        echo [WARN] No .env.example found either.
        echo Creating a minimal .env file...
        echo # Add your OpenRouter API key here > .env
        echo OPENROUTER_API_KEY=your_api_key_here >> .env
        echo OPENROUTER_MODEL=openai/gpt-oss-20b:free >> .env
        echo [INFO] Please edit .env and add your OPENROUTER_API_KEY
    )
    echo.
)

:: Install dependencies if node_modules does not exist
if not exist "node_modules" (
    echo [INFO] Installing dependencies...
    call npm install
    if %ERRORLEVEL% NEQ 0 (
        echo [ERROR] Failed to install dependencies.
        pause
        exit /b 1
    )
    echo [OK] Dependencies installed successfully.
) else (
    echo [OK] Dependencies already installed.
)
echo.

:: Start the development server in background
echo [INFO] Starting HealthVault AI development server...
echo.
start /B "" cmd /c "npm run dev" > server.log 2>&1

:: Wait a few seconds for the server to initialize
echo [INFO] Waiting for server to start...
timeout /t 5 /nobreak >nul

:: Open the browser automatically
echo [INFO] Opening browser to http://localhost:3000 ...
start "" http://localhost:3000

echo.
echo ============================================
echo  HealthVault AI is now running!
echo  Open: http://localhost:3000
echo  Server log: server.log
echo  Close this window or press Ctrl+C to stop.
echo ============================================
echo.

:: Wait so the user can see the message and stop if needed
pause

