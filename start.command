#!/bin/bash

# VarunStore E-commerce Launcher
# This script starts both the backend server and frontend Angular app

# Get the directory where this script is located
DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"

echo "🚀 Starting VarunStore E-commerce Application..."
echo "================================================"

# Function to cleanup on exit
cleanup() {
    echo ""
    echo "🛑 Shutting down servers..."
    kill $SERVER_PID 2>/dev/null
    kill $CLIENT_PID 2>/dev/null
    exit 0
}

# Set up trap to catch Ctrl+C
trap cleanup INT TERM

# Start the backend server
echo ""
echo "📦 Starting Backend Server (Port 5001)..."
cd "$DIR/server"
node server.js > ../server.log 2>&1 &
SERVER_PID=$!
sleep 3

# Check if server started successfully
if ! ps -p $SERVER_PID > /dev/null; then
    echo "❌ Failed to start backend server"
    echo "Check server.log for details"
    exit 1
fi

echo "✅ Backend server running (PID: $SERVER_PID)"

# Start the Angular frontend
echo ""
echo "🎨 Starting Frontend Application (Port 4200)..."
cd "$DIR/client"

# Check if node_modules exists, if not run npm install
if [ ! -d "node_modules" ]; then
    echo "📥 Installing frontend dependencies (first time setup)..."
    npm install
fi

npm start > ../client.log 2>&1 &
CLIENT_PID=$!

echo "✅ Frontend server starting (PID: $CLIENT_PID)"
echo ""
echo "================================================"
echo "🎉 VarunStore is launching!"
echo "================================================"
echo ""
echo "📍 Backend API:  http://localhost:5001/api"
echo "📍 Frontend UI:  http://localhost:4200"
echo ""
echo "⏳ Waiting for Angular to compile..."
sleep 15

# Open the browser
echo "🌐 Opening browser..."
open http://localhost:4200

echo ""
echo "✨ Application is ready!"
echo ""
echo "Logs:"
echo "  - Server logs: server.log"
echo "  - Client logs: client.log"
echo ""
echo "Press Ctrl+C to stop all servers"
echo "================================================"

# Wait for user to stop
wait
