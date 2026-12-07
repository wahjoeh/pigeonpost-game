@echo off
title Pigeon Post - server (tutup jendela ini untuk berhenti)
cd /d "%~dp0"
echo.
echo   PIGEON POST: Personal Letters
echo   Buka di browser:  http://localhost:8810
echo   (Jangan buka alamat http://[::]:8810 - itu tidak bisa dibuka di Windows.)
echo   Tutup jendela ini untuk menghentikan game.
echo.
start "" http://localhost:8810
where python >nul 2>nul
if %errorlevel%==0 (
  python -m http.server 8810 --bind 127.0.0.1
) else (
  py -m http.server 8810 --bind 127.0.0.1
)
pause
