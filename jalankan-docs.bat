@echo off
title MCB Docs
cd /d "%~dp0"

if not exist node_modules (
  echo Memasang dependency dulu, tunggu sebentar...
  call npm install
)

echo Membuka http://localhost:5173/mcb-docs/ ...
start "" cmd /c "timeout /t 4 >nul & start http://localhost:5173/mcb-docs/"

call npm run docs:dev
pause
