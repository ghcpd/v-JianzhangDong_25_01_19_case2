@echo off
setlocal
cd /d %~dp0

if not exist node_modules (
  echo Installing dependencies...
  npm install
)

echo Launching dev server on http://localhost:5173
start "forum-demo" "http://localhost:5173"
npm run dev -- --host 0.0.0.0 --port 5173
endlocal
