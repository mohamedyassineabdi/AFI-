#!/usr/bin/env sh
# Start the three local servers on macOS / Linux (Windows: double-click START_WINDOWS.bat).
# Ctrl+C stops all of them.
cd "$(dirname "$0")" || exit 1

if [ -x .venv/bin/python ]; then PY=.venv/bin/python; else PY=${PYTHON:-python3}; fi
if ! "$PY" -c "import bs4, requests" >/dev/null 2>&1; then
  echo "Installing Python dependencies..."
  "$PY" -m pip install -r requirements.txt || exit 1
fi

trap 'kill 0' INT TERM EXIT
"$PY" gis/server.py --port 8001 &
"$PY" mirror.py serve --port 8000 &
"$PY" redesign/server.py --port 8002 &
sleep 2

URL=http://127.0.0.1:8002/
echo "Redesign:       $URL"
echo "GIS map:        http://127.0.0.1:8001/"
echo "Captured site:  http://127.0.0.1:8000/"
echo "Press Ctrl+C to stop."
if command -v open >/dev/null 2>&1; then open "$URL"; elif command -v xdg-open >/dev/null 2>&1; then xdg-open "$URL" >/dev/null 2>&1; fi
wait
