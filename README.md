# PrepHub - Placement Preparation Platform

A premium full-stack web application designed to help students prepare for technical placements. Build with modern tech stack and futuristic UI.

## 🎯 Features

### Authentication & User Management
- ✅ Signup/Login with JWT authentication
- ✅ Secure password hashing with bcryptjs
- ✅ Protected routes and endpoints
- ✅ User profile management
- ✅ Skill tracking

### Aptitude Practice
- ✅ MCQ-based questions (Quantitative, Logical Reasoning, Verbal)
- ✅ Real-time score tracking
- ✅ Category-wise filtering
- ✅ Detailed explanations
- ✅ Accuracy statistics

### Coding Challenges
- ✅ LeetCode-style problems
- ✅ Difficulty levels (Easy, Medium, Hard)
- ✅ Company tags and filters
- ✅ Code editor interface
- ✅ Solution submission tracking

### Mock Interviews
- ✅ AI-like interview simulator
- ✅ HR + Technical questions
- ✅ Predefined responses
- ✅ Interview experience sharing
- ✅ Company-wise filtering

### Progress & Analytics
- ✅ Daily streak tracking
- ✅ Points-based scoring system
- ✅ Weekly performance charts
- ✅ Accuracy metrics
- ✅ Auto-saved progress

### Leaderboard
- ✅ Global rankings
- ✅ Points system
- ✅ Streak multiplier
- ✅ Real-time updates
- ✅ Your rank display

### Additional Features
- ✅ Notes & bookmarks
- ✅ Dark mode (default)
- ✅ Responsive design
- ✅ Glassmorphism UI
- ✅ Smooth animations

## 🛠️ Tech Stack

### Frontend
- **React.js 18** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Axios** - HTTP client
- **React Router** - Navigation
- **React Icons** - Icon library
- **Lucide Icons** - Additional icons

### Backend
- **Node.js** - Runtime
- **Express.js** - Server framework
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **File System** - JSON storage
- **CORS** - Cross-origin support

## 📁 Project Structure

```
placement-prep-platform/
├── frontend/
│   ├── src/
│   │   ├── components/       # Reusable UI components
│   │   ├── pages/           # Page components
│   │   ├── services/        # API services
│   │   ├── context/         # React context
│   │   ├── hooks/           # Custom hooks
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
│
└── backend/
    ├── routes/              # API routes
    ├── controllers/         # Route controllers
    ├── middleware/          # Express middleware
    ├── data/               # JSON data files
    │   ├── users.json
    │   ├── questions.json
    │   ├── challenges.json
    │   ├── progress.json
    │   └── leaderboard.json
    ├── utils/              # Utility functions
    ├── server.js
    └── package.json
```

## 🚀 Quick Start

### Prerequisites
- Node.js 14+ and npm
- Git

### Installation

#### 1. Clone the repository
```bash
git clone <repo-url>
cd placement-prep-platform
```

#### 2. Setup Backend

```bash
cd backend

# Install dependencies
npm install

# Start the server
npm run dev
```

The backend will run at `http://localhost:5000`

#### 3. Setup Frontend

In a new terminal:

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

The frontend will run at `http://localhost:3000`

#### 4. Access the Application

Open your browser and navigate to:
```
http://localhost:3000
```

## 📚 API Documentation

### Authentication
```
POST   /api/auth/signup        - Create new user
POST   /api/auth/login         - Login user
GET    /api/auth/profile       - Get user profile (protected)
PUT    /api/auth/profile       - Update profile (protected)
```

### Aptitude Questions
```
GET    /api/questions          - Get all questions
GET    /api/questions?category=Quantitative
GET    /api/questions/:id      - Get single question
POST   /api/questions/submit   - Submit answer (protected)
GET    /api/questions/user/progress - Get user progress (protected)
```

### Coding Challenges
```
GET    /api/challenges         - Get challenges
GET    /api/challenges?difficulty=easy
GET    /api/challenges/:id     - Get challenge details
POST   /api/challenges/submit  - Submit solution (protected)
GET    /api/challenges/user/progress - Get user progress (protected)
```

### Interview
```
GET    /api/interview/questions       - Get interview questions
POST   /api/interview/response        - Get AI response (protected)
GET    /api/interview/experiences    - Get interview experiences
POST   /api/interview/experiences    - Add experience (protected)
```

### Leaderboard
```
GET    /api/leaderboard             - Get global leaderboard
GET    /api/leaderboard/rank        - Get user rank (protected)
```

### Bookmarks & Notes
```
POST   /api/user/notes              - Save note (protected)
GET    /api/user/notes              - Get user notes (protected)
PUT    /api/user/notes/:noteId      - Update note (protected)
DELETE /api/user/notes/:noteId      - Delete note (protected)
POST   /api/user/bookmarks/toggle   - Toggle bookmark (protected)
GET    /api/user/bookmarks          - Get bookmarks (protected)
```

## 🔐 Authentication

The application uses JWT (JSON Web Tokens) for authentication:

1. User signs up/logs in
2. Server generates JWT token
3. Token stored in localStorage
4. Token sent with every protected request
5. Backend validates token and processes request

**Demo Credentials:**
```
Email: john@example.com
Password: password123
```

## 📊 Sample Data

The application comes with pre-populated sample data:

- **Users**: 2 sample users with different stats
- **Questions**: 6 aptitude questions across 3 categories
- **Challenges**: 6 coding problems with varying difficulty
- **Leaderboard**: Pre-populated rankings
- **Interview Experiences**: Sample company interviews

## 🎨 UI Features

### Glassmorphism Design
- Modern frosted glass effect
- Semi-transparent layers
- Smooth blur effects

### Animations
- Framer Motion for smooth transitions
- Staggered animations
- Hover effects
- Loading states

### Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px)
- Touch-friendly interface

### Color Scheme
- Primary: Purple (#8b5cf6)
- Secondary: Cyan (#06b6d4)
- Background: Dark slate (#0f172a)
- Accents: Pink, Blue, Green

## 🔧 Configuration

### Environment Variables

Backend (`.env`):
```
NODE_ENV=development
PORT=5000
JWT_SECRET=your-secret-key-change-this
```

Frontend (`.env.local`):
```
VITE_API_URL=http://localhost:5000/api
```

## 📈 Performance Optimization

- Lazy loading of pages
- Code splitting with React Router
- Optimized animations
- Efficient API calls
- Caching strategies

## 🧪 Testing

To test the application:

1. **Sign Up**: Create a new account
2. **Login**: Test with demo credentials
3. **Dashboard**: View stats and progress
4. **Practice**: Solve aptitude questions
5. **Coding**: Submit code solutions
6. **Leaderboard**: Check rankings
7. **Profile**: Update profile information

## 🐛 Common Issues & Solutions

### Port Already in Use
```bash
# Backend (port 5000)
lsof -ti:5000 | xargs kill -9

# Frontend (port 3000)
lsof -ti:3000 | xargs kill -9
```

### Dependencies Issue
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### CORS Issues
- Ensure backend CORS middleware is enabled
- Check API URL in frontend services

## 🚀 Deployment

### Frontend (Vercel/Netlify)
```bash
npm run build
# Upload dist folder
```

### Backend (Heroku/Railway)
```bash
npm install -g heroku
heroku login
heroku create
git push heroku main
```

## 📝 Code Style

- ESLint configured
- Prettier formatting
- Component-based architecture
- Modular code structure
- Clear naming conventions

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📄 License

This project is open source and available under the MIT License.

## 💡 Future Enhancements

- [ ] Database integration (MongoDB)
- [ ] Email verification
- [ ] Payment integration
- [ ] Real AI interview simulation
- [ ] Video recording for interviews
- [ ] Resume builder
- [ ] Job listings integration
- [ ] Community features
- [ ] Mobile app
- [ ] Real-time notifications

## 🎓 Learn More

- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion)
- [Express.js](https://expressjs.com)

## 👨‍💻 Support

For issues and questions:
- Create an issue in the repository
- Check existing documentation
- Review sample data and APIs

## 🏆 Features Showcase

### Dashboard
- Welcome message with user streak
- Performance metrics cards
- Weekly activity chart
- Quick statistics
- Upcoming tasks

### Aptitude Practice
- Category-wise questions
- Real-time scoring
- Detailed explanations
- Progress tracking
- Accuracy metrics

### Coding Challenges
- Multiple difficulty levels
- Company filtering
- Code editor interface
- Acceptance rates
- Solution tracking

### Leaderboard
- Global rankings
- User statistics
- Streak system
- Points display
- Your rank highlight

## 🎯 Next Steps

1. **Explore Features**: Try different sections
2. **Solve Problems**: Practice questions and challenges
3. **Track Progress**: Monitor your improvement
4. **Compete**: Climb the leaderboard
5. **Share Experience**: Add interview experiences

---

**PrepHub** - Empowering the next generation of tech professionals! 🚀

Made with ❤️ for placement success.
