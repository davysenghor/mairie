@echo off
chcp 65001 > nul
echo.
echo ============================================
echo    CREATION D'UN NOUVEL AGENT
echo ============================================
echo.

node scripts/create-agent.js
pause
