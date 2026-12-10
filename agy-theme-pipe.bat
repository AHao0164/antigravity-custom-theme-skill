@echo off
setlocal
cd /d "%~dp0"
echo [Antigravity Custom Theme] Switching to Secure Zero-Port Pipe Mode...
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0scripts\install-win-pipe.ps1" %*
if errorlevel 1 (
    echo.
    echo [Antigravity Custom Theme] Setup encountered an error. Check messages above.
    pause
    exit /b 1
)
echo.
echo [Antigravity Custom Theme] Zero-Port Pipe Mode Ready! Closing in 3 seconds...
timeout /t 3 /nobreak >nul
endlocal
