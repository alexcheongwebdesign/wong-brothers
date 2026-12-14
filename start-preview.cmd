@echo off
REM Local preview of the WB Refrigeration site: http://localhost:4341/
cd /d "%~dp0"
if not exist node_modules call npm install
call npm run build || goto :eof
set PORT=4341
set HOST=127.0.0.1
start "" http://localhost:4341/
node .output\server\index.mjs
