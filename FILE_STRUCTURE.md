# Project File Structure

```
placement-prep-platform/
│
├── 📄 README.md                    # Main project documentation
├── 📄 SETUP_GUIDE.md               # Detailed setup instructions
├── 📄 API_REFERENCE.md             # Complete API documentation
├── 📄 quick-start.sh               # Quick setup script
├── 📄 .gitignore                   # Git ignore rules
│
├── 📂 frontend/                    # React.js Frontend
│   ├── 📄 package.json             # Dependencies & scripts
│   ├── 📄 vite.config.js           # Vite configuration
│   ├── 📄 tailwind.config.js       # Tailwind CSS configuration
│   ├── 📄 postcss.config.js        # PostCSS configuration
│   ├── 📄 .env.example             # Environment template
│   ├── 📄 index.html               # HTML entry point
│   │
│   └── 📂 src/
│       ├── 📄 main.jsx             # React entry point
│       ├── 📄 App.jsx              # Root component
│       ├── 📄 index.css            # Global styles
│       ├── 📄 config.js            # App configuration
│       │
│       ├── 📂 components/          # Reusable components
│       │   ├── Navbar.jsx          # Navigation bar
│       │   ├── Toast.jsx           # Toast notifications
│       │   ├── LoadingSpinner.jsx  # Loading state
│       │   ├── Card.jsx            # Card wrapper
│       │   └── Button.jsx          # Button component
│       │
│       ├── 📂 pages/               # Page components
│       │   ├── Home.jsx            # Landing page
│       │   ├── Signup.jsx          # Registration page
│       │   ├── Login.jsx           # Login page
│       │   ├── Dashboard.jsx       # User dashboard
│       │   ├── Aptitude.jsx        # Aptitude practice
│       │   ├── Coding.jsx          # Coding challenges
│       │   ├── Leaderboard.jsx     # Rankings page
│       │   └── Profile.jsx         # User profile
│       │
│       ├── 📂 services/            # API services
│       │   └── api.js              # Axios API client
│       │
│       ├── 📂 context/             # React Context
│       │   └── AuthContext.jsx     # Authentication context
│       │
│       └── 📂 hooks/               # Custom React hooks
│           └── useCustom.js        # Custom hooks
│
└── 📂 backend/                     # Express.js Backend
    ├── 📄 package.json             # Dependencies & scripts
    ├── 📄 server.js                # Express server
    ├── 📄 .env.example             # Environment template
    │
    ├── 📂 routes/                  # API routes
    │   ├── authRoutes.js           # Auth endpoints
    │   ├── questionRoutes.js       # Question endpoints
    │   ├── challengeRoutes.js      # Challenge endpoints
    │   ├── interviewRoutes.js      # Interview endpoints
    │   ├── leaderboardRoutes.js    # Leaderboard endpoints
    │   └── bookmarkRoutes.js       # Notes/Bookmarks endpoints
    │
    ├── 📂 controllers/             # Route handlers
    │   ├── authController.js       # Auth logic
    │   ├── questionController.js   # Question logic
    │   ├── challengeController.js  # Challenge logic
    │   ├── interviewController.js  # Interview logic
    │   ├── leaderboardController.js
    │   └── bookmarkController.js
    │
    ├── 📂 middleware/              # Express middleware
    │   └── auth.js                 # JWT & error handling
    │
    ├── 📂 utils/                   # Utility functions
    │   ├── fileStorage.js          # JSON file operations
    │   └── jwt.js                  # JWT helpers
    │
    └── 📂 data/                    # JSON data files
        ├── users.json              # User accounts
        ├── questions.json          # Aptitude questions
        ├── challenges.json         # Coding challenges
        ├── progress.json           # User progress
        ├── leaderboard.json        # Rankings
        ├── interviews.json         # Interview experiences
        ├── notes.json              # User notes (auto-created)
        └── bookmarks.json          # Bookmarks (auto-created)
```

## 📊 File Statistics

### Frontend
- **Components**: 5 reusable components
- **Pages**: 8 page components
- **Services**: 1 API client
- **Hooks**: Custom utilities for theme & toast
- **Styles**: Tailwind CSS + Framer Motion

### Backend
- **Routes**: 6 route modules (40+ endpoints)
- **Controllers**: 6 controller modules
- **Middleware**: Authentication & error handling
- **Data**: 8 JSON data files
- **Utils**: File storage & JWT utilities

### Documentation
- **README.md**: Complete project guide (400+ lines)
- **SETUP_GUIDE.md**: Installation instructions (300+ lines)
- **API_REFERENCE.md**: Full API docs (400+ lines)

## 🎯 Key Statistics

- **Total Files**: 40+
- **Total Components**: 13
- **API Endpoints**: 40+
- **Authentication**: JWT-based
- **Database**: JSON file storage
- **Responsive**: Mobile to Desktop
- **Animations**: Framer Motion integrated
- **Styling**: Tailwind CSS + custom CSS

## 🚀 Quick Access

### Important Files to Modify
1. **Frontend Config**: `frontend/src/config.js`
2. **Backend Config**: `backend/.env`
3. **Frontend Config**: `frontend/.env.local`
4. **Tailwind Theme**: `frontend/tailwind.config.js`

### Main Entry Points
- **Frontend**: `frontend/src/main.jsx`
- **Backend**: `backend/server.js`

### Data Files
- All stored in: `backend/data/`
- JSON format for easy editing
- Auto-created if missing

## 📝 Notes

- All code is beginner-friendly with comments
- Reusable components for faster development
- Modular architecture for easy scaling
- Sample data included for testing
- Error handling implemented throughout
- Responsive design for all devices
