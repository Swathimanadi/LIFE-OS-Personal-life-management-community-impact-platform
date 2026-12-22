@echo off
title LifeOS Server
cd /d "%~dp0"
echo Starting LifeOS (backend + frontend)...
node "%~dp0run-lifeos.js"
if errorlevel 1 (
  echo.
  echo LifeOS stopped with an error.
  pause
)
