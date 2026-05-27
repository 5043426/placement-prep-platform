#!/bin/bash

# PrepHub Quick Start Script
# This script automates the setup process

set -e

echo "🚀 PrepHub - Placement Preparation Platform"
echo "=========================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install it from https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js detected: $(node --version)"
echo "✅ npm detected: $(npm --version)"
echo ""

# Backend Setup
echo "📦 Setting up Backend..."
cd backend

if [ ! -d "node_modules" ]; then
    echo "  Installing dependencies..."
    npm install > /dev/null 2>&1
    echo "  ✅ Dependencies installed"
else
    echo "  ✅ Dependencies already installed"
fi

if [ ! -f ".env" ]; then
    echo "  Creating .env file..."
    cp .env.example .env
    echo "  ✅ .env file created"
fi

cd ..

# Frontend Setup
echo ""
echo "📦 Setting up Frontend..."
cd frontend

if [ ! -d "node_modules" ]; then
    echo "  Installing dependencies..."
    npm install > /dev/null 2>&1
    echo "  ✅ Dependencies installed"
else
    echo "  ✅ Dependencies already installed"
fi

if [ ! -f ".env.local" ]; then
    echo "  Creating .env.local file..."
    cp .env.example .env.local
    echo "  ✅ .env.local file created"
fi

cd ..

echo ""
echo "=========================================="
echo "✅ Setup Complete!"
echo "=========================================="
echo ""
echo "🚀 To start the application:"
echo ""
echo "  Terminal 1 (Backend):"
echo "    cd backend"
echo "    npm run dev"
echo ""
echo "  Terminal 2 (Frontend):"
echo "    cd frontend"
echo "    npm run dev"
echo ""
echo "📍 Access the application at: http://localhost:3000"
echo ""
echo "🔑 Demo Credentials:"
echo "    Email: john@example.com"
echo "    Password: password123"
echo ""
echo "📚 Documentation:"
echo "    - README.md - Project overview and features"
echo "    - SETUP_GUIDE.md - Detailed setup instructions"
echo "    - API_REFERENCE.md - Complete API documentation"
echo ""
