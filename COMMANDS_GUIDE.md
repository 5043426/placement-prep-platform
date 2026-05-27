# 🚀 Quick Commands Guide

## Initial Setup

### One-Time Setup (Automatic)
```bash
# Make script executable
chmod +x quick-start.sh

# Run quick setup
./quick-start.sh
```

### Manual Setup
```bash
# Backend
cd backend
npm install

# Frontend
cd frontend
npm install
```

---

## Running the Application

### Start Backend Server
```bash
cd backend
npm run dev
```
✅ Server will run at: `http://localhost:5000`

### Start Frontend Server (New Terminal)
```bash
cd frontend
npm run dev
```
✅ App will run at: `http://localhost:3000`

---

## Building for Production

### Build Frontend
```bash
cd frontend
npm run build
```
✅ Creates optimized build in `frontend/dist/`

### Preview Production Build
```bash
cd frontend
npm preview
```

---

## Environment Setup

### Backend Configuration
```bash
cd backend
# Copy template
cp .env.example .env

# Edit configuration (optional)
nano .env  # or vim .env
```

### Frontend Configuration
```bash
cd frontend
# Copy template
cp .env.example .env.local

# Edit configuration (optional)
nano .env.local  # or vim .env.local
```

---

## Development Commands

### Frontend Development
```bash
cd frontend

# Start dev server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build
npm preview

# Check for errors
npm run lint  # if eslint configured
```

### Backend Development
```bash
cd backend

# Start with auto-reload
npm run dev

# Start production version
npm start

# Check dependencies
npm list
```

---

## Database Operations

### View Data Files
```bash
# Backend data storage location
backend/data/

# View users
cat backend/data/users.json

# View questions
cat backend/data/questions.json

# View challenges
cat backend/data/challenges.json

# View progress
cat backend/data/progress.json

# View leaderboard
cat backend/data/leaderboard.json

# View interviews
cat backend/data/interviews.json
```

### Edit Data Files
```bash
# Edit with nano
nano backend/data/users.json

# Edit with vim
vim backend/data/users.json

# Edit with VS Code
code backend/data/users.json
```

---

## Testing & Debugging

### Test API with cURL

#### Authentication
```bash
# Signup
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123"
  }'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

#### Get Questions
```bash
# All questions
curl http://localhost:5000/api/questions

# By category
curl http://localhost:5000/api/questions?category=Quantitative
```

#### Get Challenges
```bash
# All challenges
curl http://localhost:5000/api/challenges

# By difficulty
curl http://localhost:5000/api/challenges?difficulty=easy
```

#### Get Leaderboard
```bash
curl http://localhost:5000/api/leaderboard
```

### Access Developer Tools
```bash
# Frontend DevTools
# Press F12 or Ctrl+Shift+I in browser

# React DevTools (if installed)
# Access in browser console: React.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED
```

---

## Troubleshooting Commands

### Clear Cache & Reinstall
```bash
# Backend
cd backend
rm -rf node_modules package-lock.json
npm cache clean --force
npm install

# Frontend
cd frontend
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
```

### Kill Port Processes
```bash
# Kill process on port 5000 (backend)
lsof -ti:5000 | xargs kill -9
# OR
fuser -k 5000/tcp

# Kill process on port 3000 (frontend)
lsof -ti:3000 | xargs kill -9
# OR
fuser -k 3000/tcp
```

### Check Ports
```bash
# Check if port is in use
lsof -i :5000
lsof -i :3000

# Alternative for Windows
netstat -ano | findstr :5000
netstat -ano | findstr :3000
```

### Verify Node Installation
```bash
# Check Node version
node --version
# Should be: v14.0.0 or higher

# Check npm version
npm --version
# Should be: v6.0.0 or higher

# Check npm packages location
npm root -g
```

---

## Git Commands

### Initialize Git (if not already done)
```bash
git init
git add .
git commit -m "Initial commit: PrepHub platform"
```

### Useful Git Commands
```bash
# Check status
git status

# Add all changes
git add .

# Commit changes
git commit -m "Your message here"

# View logs
git log --oneline

# Create new branch
git checkout -b feature-name

# Switch branches
git checkout main
```

---

## Deployment Commands

### Deploy Frontend (Vercel Example)
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy from frontend folder
cd frontend
vercel
```

### Deploy Backend (Heroku Example)
```bash
# Install Heroku CLI
npm install -g heroku

# Login to Heroku
heroku login

# Create app
cd backend
heroku create app-name

# Deploy
git push heroku main
```

---

## Docker Commands (If Using Docker)

### Build Docker Image
```bash
# For backend
docker build -t prehhub-backend ./backend

# For frontend
docker build -t prephub-frontend ./frontend
```

### Run Docker Container
```bash
# Backend
docker run -p 5000:5000 prephub-backend

# Frontend
docker run -p 3000:3000 prephub-frontend
```

---

## System Commands

### Terminal Navigation
```bash
# Current directory
pwd

# List files
ls              # Linux/Mac
dir             # Windows

# Change directory
cd placement-prep-platform
cd backend
cd ..

# Go home
cd ~

# Go to specific path
cd /path/to/directory
```

### File Operations
```bash
# Create file
touch filename.js
echo "" > filename.js

# Create directory
mkdir folder-name

# Delete file
rm filename.js
del filename.js  # Windows

# Delete directory
rm -rf folder-name
rmdir folder-name  # Windows (empty only)

# Copy file
cp source.js destination.js
copy source.js destination.js  # Windows

# Move/Rename
mv old-name.js new-name.js
move old-name.js new-name.js  # Windows
```

---

## Environment Variables

### Set Environment Variables (Temporary)
```bash
# Linux/Mac
export NODE_ENV=production
export PORT=5001

# Windows
set NODE_ENV=production
set PORT=5001
```

### Set Environment Variables (Permanent)
```bash
# Linux/Mac - Add to .bashrc or .zshrc
export NODE_ENV=production

# Windows - Use System Properties or set in .env file
```

---

## Package Management

### Install Specific Package
```bash
# Backend
cd backend
npm install package-name

# Frontend
cd frontend
npm install package-name
```

### Update Packages
```bash
# Check for updates
npm outdated

# Update all packages
npm update

# Update specific package
npm install package-name@latest
```

### Remove Package
```bash
npm uninstall package-name
```

---

## Useful VS Code Commands

### Open Project in VS Code
```bash
# Open current folder
code .

# Open specific folder
code /path/to/placement-prep-platform
```

### VS Code Terminal
```bash
# Open integrated terminal
Ctrl + `

# Open new terminal
Ctrl + Shift + `

# Split terminal
Ctrl + Alt + "
```

---

## NPM Scripts Reference

### Available Scripts

**Backend:**
```bash
npm run dev      # Start with auto-reload
npm start        # Start production version
```

**Frontend:**
```bash
npm run dev      # Start dev server
npm run build    # Build for production
npm preview      # Preview production build
```

---

## Health Checks

### Check Backend Health
```bash
# Via terminal
curl http://localhost:5000/api/health

# Should return:
# {"status":"Server is running"}
```

### Check Frontend Status
```bash
# Open in browser
http://localhost:3000

# Should load home page
```

---

## Performance Testing

### Measure Build Time
```bash
cd frontend
# Time shows build duration
time npm run build
```

### Check Bundle Size
```bash
cd frontend
npm run build
# Check dist/ folder size
du -sh dist/
```

---

## Cleanup Commands

### Clear All Caches
```bash
# npm cache
npm cache clean --force

# Clear system cache
# Linux/Mac
rm -rf ~/.npm

# Clear build folders
rm -rf backend/dist
rm -rf frontend/dist
```

### Reset Project
```bash
# Remove all dependencies
rm -rf backend/node_modules backend/package-lock.json
rm -rf frontend/node_modules frontend/package-lock.json

# Reinstall
cd backend && npm install
cd ../frontend && npm install
```

---

## Quick Reference

| Command | Purpose | Location |
|---------|---------|----------|
| `npm run dev` | Start dev server | backend/ or frontend/ |
| `npm start` | Start production | backend/ |
| `npm run build` | Build project | frontend/ |
| `npm install` | Install dependencies | Any with package.json |
| `npm list` | List installed packages | Any with package.json |
| `curl http://localhost:5000/api/health` | Check backend | Terminal |
| `git status` | Git status | Root directory |

---

## 📞 Common Issues & Quick Fixes

| Issue | Command |
|-------|---------|
| Port in use | `lsof -ti:5000 \| xargs kill -9` |
| Dependencies error | `npm cache clean --force && npm install` |
| Module not found | `rm -rf node_modules && npm install` |
| CORS error | Check backend CORS middleware |
| API not working | Check if backend is running |
| Hot reload not working | Restart dev server |

---

**Happy Coding! 🎉**

For more help, check the documentation files:
- README.md
- SETUP_GUIDE.md
- API_REFERENCE.md
