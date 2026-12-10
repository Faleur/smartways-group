@echo off
title SmartWays Group - serveur local (laisser cette fenetre ouverte)
cd /d "%~dp0"
where npm >nul 2>nul || (echo Node.js n est pas installe. Installez-le depuis https://nodejs.org puis relancez ce fichier. & pause & exit /b 1)
if not exist node_modules\.bin\vite.cmd (echo Installation des dependances... & call npm install || (pause & exit /b 1))
echo Demarrage du serveur... le navigateur s ouvrira tout seul quand le site sera pret.
call npm run dev -- --open
echo.
echo Le serveur s est arrete. Lisez le message ci-dessus.
pause
