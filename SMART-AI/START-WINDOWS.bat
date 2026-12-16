@echo off
setlocal
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js 20 oder neuer ist erforderlich.
  echo Installiere Node.js mit Hilfe eines Erwachsenen und starte diese Datei erneut.
  pause
  exit /b 1
)

if not exist ".env" (
  copy ".env.example" ".env" >nul
  echo.
  echo Die Datei .env wurde erstellt.
  echo Oeffne sie mit Editor und trage deinen API-Schluessel ein.
  echo Danach speichere die Datei und starte START-WINDOWS.bat erneut.
  echo.
  start notepad ".env"
  pause
  exit /b 0
)

echo NEXUS AI wird gestartet ...
start "" "http://127.0.0.1:3210"
node server.mjs
pause