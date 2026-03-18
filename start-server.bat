@echo off
echo ========================================
echo LearnDepth Authentication Server
echo ========================================
echo.
echo Checking if dependencies are installed...
if not exist "node_modules\" (
    echo Installing dependencies...
    call npm install
    echo.
)

echo Starting server...
echo Server will run on http://localhost:3000
echo.
echo Press Ctrl+C to stop the server
echo ========================================
echo.
node server.js
