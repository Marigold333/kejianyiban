@echo off
cd /d "%~dp0"
title Guan Zhong Kui Dao
chcp 65001 >nul
where node >nul 2>nul
if not errorlevel 1 (
  node server.cjs
  goto end
)
if not exist node.exe (
  echo Node.js not found. Downloading the official node.exe from nodejs.org, about 80 MB...
  curl.exe -L --fail -o node.part https://nodejs.org/dist/v22.24.0/win-x64/node.exe
  if errorlevel 1 goto fail
  ren node.part node.exe
)
.\node.exe server.cjs
goto end
:fail
echo Download failed. Please install Node.js from https://nodejs.org and run this file again.
:end
echo.
pause
