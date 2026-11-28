@echo off
cd /d "%~dp0"
if exist ".venv\Scripts\python.exe" (
  set "PY=.venv\Scripts\python.exe"
) else (
  where py >nul 2>nul
  if errorlevel 1 (set "PY=python") else (set "PY=py -3")
)
%PY% -c "import bs4, requests" >nul 2>nul
if errorlevel 1 (
  %PY% -m pip install -r requirements.txt
  if errorlevel 1 (pause & exit /b 1)
)
%PY% -c "import bs4, requests" >nul 2>nul
if errorlevel 1 (echo Required Python dependencies are not available. & pause & exit /b 1)
start "AFI local GIS" cmd /k %PY% gis\server.py --port 8001
start "AFI institutional local" cmd /k %PY% mirror.py serve --port 8000
start "AFI redesign local" cmd /k %PY% redesign\server.py --port 8002
timeout /t 2 /nobreak >nul
start "" http://127.0.0.1:8002/
