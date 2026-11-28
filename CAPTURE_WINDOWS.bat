@echo off
cd /d "%~dp0"
echo Public read-only collection. Proceed only with permission and applicable site rules.
choice /M "Start institutional capture"
if errorlevel 2 exit /b
if exist ".venv\Scripts\python.exe" (
  set "PY=.venv\Scripts\python.exe"
) else (
  where py >nul 2>nul
  if errorlevel 1 (set "PY=python") else (set "PY=py -3")
)
%PY% -m pip install -r requirements.txt
if errorlevel 1 (pause & exit /b 1)
%PY% mirror.py capture
choice /M "Collect remaining GIS detail datasets for captured zones"
if errorlevel 2 exit /b
%PY% collect_gis.py
pause
