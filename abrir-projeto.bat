@echo off
cd /d "%~dp0"

if not exist node_modules (
  echo Instalando dependencias...
  call npm install
)

echo Abrindo Pizzaria Napoli React...
call npm start
