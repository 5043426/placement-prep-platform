# Setup & Installation Guide

## System Requirements

- **Node.js**: v14.0.0 or higher
- **npm**: v6.0.0 or higher
- **Git**: Latest version
- **OS**: Windows, macOS, or Linux
- **RAM**: 4GB minimum
- **Storage**: 500MB free space

## Pre-Installation Checklist

```bash
# Verify Node.js installation
node --version
# Expected: v14.0.0 or higher

# Verify npm installation
npm --version
# Expected: v6.0.0 or higher
```

## Full Installation Steps

### Step 1: Clone the Repository

```bash
git clone <your-repo-url>
cd placement-prep-platform
```

### Step 2: Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Edit .env and update JWT_SECRET (optional)
nano .env  # or use your preferred editor
```

**Backend package.json includes:**
- express
- cors
- jsonwebtoken
- bcryptjs
- dotenv

### Step 3: Frontend Setup

```bash
cd ../frontend

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local
```

**Frontend dependencies installed:**
- react
- react-router-dom
- axios
- framer-motion
- tailwindcss
- vite

### Step 4: Start the Application

#### Terminal 1 - Backend

```bash
cd backend
npm run dev
```

Expected output:
```
✅ Server running at http://localhost:5000
📝 API Documentation: http://localhost:5000/api
```

#### Terminal 2 - Frontend

```bash
cd frontend
npm run dev
```

Expected output:
```
  VITE v4.2.0  ready in 500 ms

  ➜  Local:   http://localhost:3000/
  ➜  press h to show help
```

### Step 5: Access the Application

Open your browser and navigate to:
```
http://localhost:3000
```

## Demo Credentials

Use these to test the application without creating a new account:

**Email:** john@example.com
**Password:** password123

## Project Structure Overview

```
placement-prep-platform/
├── backend/                    # Express.js API
│   ├── routes/                # API routes
│   ├── controllers/           # Business logic
│   ├── middleware/            # Auth & error handling
│   ├── data/                  # JSON storage
│   ├── utils/                 # Helper functions
│   ├── server.js              # Entry point
│   └── package.json
│
├── frontend/                   # React.js UI
│   ├── src/
│   │   ├── components/        # Reusable components
│   │   ├── pages/             # Page components
│   │   ├── services/          # API client
│   │   ├── context/           # React Context
│   │   ├── hooks/             # Custom hooks
│   │   ├── App.jsx            # Root component
│   │   └── index.css          # Global styles
│   ├── index.html             # HTML template
│   ├── vite.config.js         # Vite config
│   ├── tailwind.config.js     # Tailwind config
│   └── package.json
│
├── README.md                  # Main documentation
└── .gitignore                # Git ignore rules
```

## Available Commands

### Backend Commands

```bash
# Start development server with auto-reload
npm run dev

# Start production server
npm start
```

### Frontend Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm preview
```

## Troubleshooting

### Issue: Port Already in Use

**Error:** `Error: listen EADDRINUSE :::5000`

**Solution:**
```bash
# Find and kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Or use a different port
PORT=5001 npm run dev
```

### Issue: npm install fails

**Error:** `npm ERR! code ERESOLVE`

**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Use legacy peer dependencies
npm install --legacy-peer-deps
```

### Issue: Module not found

**Error:** `Cannot find module 'react'`

**Solution:**
```bash
# Reinstall all dependencies
rm -rf node_modules package-lock.json
npm install
```

### Issue: API Connection Failed

**Error:** `Network request failed`

**Solution:**
1. Ensure backend is running on port 5000
2. Check CORS configuration in backend
3. Verify API URL in frontend `.env.local`

### Issue: CORS Errors

**Error:** `Access to XMLHttpRequest blocked by CORS policy`

**Solution:**
- Backend already has CORS enabled
- Verify frontend and backend are on correct ports
- Check browser console for specific error

## Development Workflow

### Making Changes to Backend

1. Edit files in `backend/` directory
2. Server will auto-reload with `npm run dev`
3. Test API using Postman or curl

### Making Changes to Frontend

1. Edit files in `frontend/src/` directory
2. Browser will hot-reload automatically
3. Check console for any errors

### Adding New Features

**For Backend:**
```bash
# 1. Create new controller in controllers/
# 2. Create new route in routes/
# 3. Import and use in server.js
```

**For Frontend:**
```bash
# 1. Create component in components/
# 2. Import in page or another component
# 3. Add styling with Tailwind CSS
```

## Environment Configuration

### Backend .env

```env
NODE_ENV=development
PORT=5000
JWT_SECRET=your-secret-key
CORS_ORIGIN=http://localhost:3000
```

### Frontend .env.local

```env
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME=PrepHub
VITE_ENABLE_ANALYTICS=true
```

## Data Storage

All data is stored in JSON files in `backend/data/`:

- **users.json** - User accounts and profiles
- **questions.json** - Aptitude questions
- **challenges.json** - Coding challenges
- **progress.json** - User progress and attempts
- **leaderboard.json** - Rankings
- **interviews.json** - Interview experiences
- **notes.json** - User notes
- **bookmarks.json** - Bookmarked items

## API Testing

### Using cURL

```bash
# Signup
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@example.com","password":"password123"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'

# Get questions
curl http://localhost:5000/api/questions
```

### Using Postman

1. Import `backend/routes/` endpoints
2. Set up environment variables
3. Add Authorization header with token for protected routes
4. Test all endpoints

## Performance Optimization Tips

1. **Frontend:**
   - Enable production build: `npm run build`
   - Use browser devtools to check bundle size
   - Lazy load pages with React Router

2. **Backend:**
   - Use clustering for multi-core processing
   - Implement caching strategies
   - Optimize JSON file reads/writes

## Security Checklist

- [ ] Change JWT_SECRET in production
- [ ] Enable HTTPS for production
- [ ] Implement rate limiting
- [ ] Validate all user inputs
- [ ] Use environment variables for sensitive data
- [ ] Sanitize database inputs
- [ ] Implement CSRF protection

## Next Steps

1. Explore the codebase
2. Read API documentation
3. Customize styling with Tailwind CSS
4. Add more features
5. Deploy to production

## Getting Help

1. Check the main README.md
2. Review inline code comments
3. Check error messages in console
4. Create GitHub issues for bugs
5. Submit pull requests for improvements

## Resources

- [Node.js Documentation](https://nodejs.org/docs/)
- [React.js Documentation](https://react.dev)
- [Express.js Guide](https://expressjs.com/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Vite Documentation](https://vitejs.dev/)

---

**Happy Coding! 🚀**
