@echo off
setlocal
cd /d "%~dp0"
title BI Carteira - Sistema Oficial
cls
echo ============================================================
echo  BI Carteira - Sistema Oficial
echo ============================================================
echo.
echo Preparando servidor local em localhost:3000 ...
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js nao encontrado neste computador.
  echo Abrindo em modo estatico pelo navegador.
  echo.
  start "" "%~dp0app\public\index.html"
  pause
  exit /b
)

REM Fecha servidor antigo na porta 3000 para evitar carregar versao anterior em cache.
for /f "tokens=5" %%a in ('netstat -ano ^| findstr ":3000" ^| findstr "LISTENING"') do (
  echo Fechando processo antigo na porta 3000: %%a
  taskkill /PID %%a /F >nul 2>nul
)

timeout /t 1 /nobreak >nul
start "" "http://localhost:3000/bi-carteira/dashboard"
node "%~dp0app\server.js"
pause
