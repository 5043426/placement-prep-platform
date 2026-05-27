# API Reference Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
All protected endpoints require a Bearer token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

---

## 🔐 Authentication Endpoints

### Signup
Create a new user account.

**Request:**
```http
POST /auth/signup
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (201):**
```json
{
  "message": "User created successfully",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "user123",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

**Error (400):**
```json
{
  "message": "User already exists"
}
```

---

### Login
Authenticate a user and get a token.

**Request:**
```http
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "user123",
    "name": "John Doe",
    "email": "john@example.com",
    "streak": 5,
    "points": 2500,
    "skills": ["Java", "Python"]
  }
}
```

**Error (401):**
```json
{
  "message": "Invalid credentials"
}
```

---

### Get User Profile
Retrieve authenticated user's profile.

**Request:**
```http
GET /auth/profile
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "user": {
    "id": "user123",
    "name": "John Doe",
    "email": "john@example.com",
    "streak": 5,
    "points": 2500,
    "skills": ["Java", "Python"],
    "joinedAt": "2024-01-15"
  }
}
```

---

### Update User Profile
Update user's name and skills.

**Request:**
```http
PUT /auth/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "John Smith",
  "skills": ["Java", "Python", "JavaScript"]
}
```

**Response (200):**
```json
{
  "message": "Profile updated successfully",
  "user": {
    "id": "user123",
    "name": "John Smith",
    "email": "john@example.com",
    "skills": ["Java", "Python", "JavaScript"]
  }
}
```

---

## 📚 Aptitude Questions Endpoints

### Get All Questions
Retrieve aptitude questions with optional filtering.

**Request:**
```http
GET /questions
GET /questions?category=Quantitative
```

**Query Parameters:**
- `category` (optional): "Quantitative", "Logical Reasoning", or "Verbal"

**Response (200):**
```json
{
  "questions": [
    {
      "id": "q1",
      "category": "Quantitative",
      "difficulty": "easy",
      "question": "What is 5 + 3?",
      "options": ["5", "8", "10", "12"],
      "correctAnswer": 1,
      "explanation": "5 + 3 = 8"
    }
  ]
}
```

---

### Get Single Question
Retrieve a specific question by ID.

**Request:**
```http
GET /questions/:id
```

**Response (200):**
```json
{
  "question": {
    "id": "q1",
    "category": "Quantitative",
    "difficulty": "easy",
    "question": "If a man walks at 5 km/hr...",
    "options": ["10 km", "15 km", "20 km", "25 km"],
    "correctAnswer": 1,
    "explanation": "Distance = Speed × Time = 5 × 3 = 15 km"
  }
}
```

---

### Submit Answer
Submit answer to a question and get immediate feedback.

**Request:**
```http
POST /questions/submit
Authorization: Bearer <token>
Content-Type: application/json

{
  "questionId": "q1",
  "selectedAnswer": 1
}
```

**Response (200):**
```json
{
  "isCorrect": true,
  "correctAnswer": 1,
  "explanation": "Distance = Speed × Time = 5 × 3 = 15 km"
}
```

---

### Get User Progress
Get user's question-solving statistics.

**Request:**
```http
GET /questions/user/progress
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "progress": [
    {
      "id": "p1",
      "userId": "user123",
      "questionId": "q1",
      "answered": true,
      "correct": true,
      "timeTaken": 45,
      "attemptedAt": "2024-02-15"
    }
  ],
  "stats": {
    "totalAttempts": 25,
    "correctAnswers": 20,
    "accuracy": "80.0"
  }
}
```

---

## 💻 Coding Challenges Endpoints

### Get All Challenges
Retrieve coding challenges with optional filters.

**Request:**
```http
GET /challenges
GET /challenges?difficulty=easy
GET /challenges?difficulty=medium&company=Google
```

**Query Parameters:**
- `difficulty` (optional): "easy", "medium", "hard"
- `company` (optional): Company name

**Response (200):**
```json
{
  "challenges": [
    {
      "id": "c1",
      "title": "Two Sum",
      "difficulty": "easy",
      "description": "Find indices of two numbers that add up to target",
      "companies": ["Google", "Amazon"],
      "topicTags": ["Array", "Hash Table"],
      "acceptanceRate": "47.3%"
    }
  ]
}
```

---

### Get Single Challenge
Retrieve a specific challenge.

**Request:**
```http
GET /challenges/:id
```

**Response (200):**
```json
{
  "challenge": {
    "id": "c1",
    "title": "Two Sum",
    "difficulty": "easy",
    "description": "Given an array of integers...",
    "companies": ["Google", "Amazon", "Facebook"],
    "topicTags": ["Array", "Hash Table"],
    "acceptanceRate": "47.3%"
  }
}
```

---

### Submit Solution
Submit code solution for a challenge.

**Request:**
```http
POST /challenges/submit
Authorization: Bearer <token>
Content-Type: application/json

{
  "challengeId": "c1",
  "code": "function twoSum(nums, target) { ... }",
  "language": "javascript"
}
```

**Response (200):**
```json
{
  "message": "All tests passed!",
  "score": 100,
  "passed": true,
  "challengeId": "c1"
}
```

---

### Get User Challenge Progress
Get user's coding challenge statistics.

**Request:**
```http
GET /challenges/user/progress
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "challenges": [
    {
      "id": "p3",
      "userId": "user1",
      "challengeId": "c1",
      "status": "completed",
      "score": 100,
      "submittedAt": "2024-02-14"
    }
  ],
  "stats": {
    "totalAttempted": 8,
    "completed": 5
  }
}
```

---

## 🎤 Interview Endpoints

### Get Interview Questions
Get predefined interview questions.

**Request:**
```http
GET /interview/questions
```

**Response (200):**
```json
{
  "questions": [
    "Tell me about yourself",
    "What are your strengths",
    "What are your weaknesses",
    "Why do you want to work here",
    "Tell me about a project you're proud of"
  ]
}
```

---

### Get Interview Response
Get AI-like response for an interview question.

**Request:**
```http
POST /interview/response
Authorization: Bearer <token>
Content-Type: application/json

{
  "question": "Tell me about yourself"
}
```

**Response (200):**
```json
{
  "response": "I'm a passionate developer with strong problem-solving skills...",
  "question": "Tell me about yourself"
}
```

---

### Get Interview Experiences
Retrieve interview experiences shared by users.

**Request:**
```http
GET /interview/experiences
GET /interview/experiences?company=Google
GET /interview/experiences?sort=helpful
```

**Query Parameters:**
- `company` (optional): Filter by company name
- `sort` (optional): "helpful" or "latest"

**Response (200):**
```json
{
  "interviews": [
    {
      "id": "i1",
      "company": "Google",
      "position": "Software Engineer",
      "author": "user1",
      "experience": "Great experience! The interview had 3 rounds...",
      "difficulty": "Hard",
      "rating": 4.5,
      "createdAt": "2024-02-10",
      "helpful": 42
    }
  ]
}
```

---

### Add Interview Experience
Share your interview experience.

**Request:**
```http
POST /interview/experiences
Authorization: Bearer <token>
Content-Type: application/json

{
  "company": "Google",
  "position": "Software Engineer",
  "experience": "Great experience! The interview had 3 rounds...",
  "difficulty": "Hard",
  "rating": 4.5
}
```

**Response (201):**
```json
{
  "message": "Interview experience added successfully",
  "interview": {
    "id": "i1",
    "company": "Google",
    "position": "Software Engineer",
    "author": "user1",
    "experience": "Great experience...",
    "difficulty": "Hard",
    "rating": 4.5,
    "createdAt": "2024-02-15",
    "helpful": 0
  }
}
```

---

## 🏆 Leaderboard Endpoints

### Get Global Leaderboard
Retrieve top users on the leaderboard.

**Request:**
```http
GET /leaderboard
GET /leaderboard?limit=50
```

**Query Parameters:**
- `limit` (optional): Number of users to return (default: 50)

**Response (200):**
```json
{
  "leaderboard": [
    {
      "rank": 1,
      "userId": "user2",
      "name": "Jane Smith",
      "points": 4800,
      "streak": 12,
      "questionsAnswered": 48,
      "challengesCompleted": 15
    },
    {
      "rank": 2,
      "userId": "user1",
      "name": "John Doe",
      "points": 2500,
      "streak": 5,
      "questionsAnswered": 25,
      "challengesCompleted": 8
    }
  ]
}
```

---

### Get User Rank
Get your current rank on the leaderboard.

**Request:**
```http
GET /leaderboard/rank
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "userId": "user1",
  "name": "John Doe",
  "points": 2500,
  "streak": 5,
  "rank": 2
}
```

---

## 📝 Notes & Bookmarks Endpoints

### Save Note
Create a new note.

**Request:**
```http
POST /user/notes
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "DSA Tips",
  "content": "Remember to practice sorting algorithms...",
  "tags": ["dsa", "algorithms"]
}
```

**Response (201):**
```json
{
  "message": "Note saved successfully",
  "note": {
    "id": "note1",
    "userId": "user1",
    "title": "DSA Tips",
    "content": "Remember to practice...",
    "tags": ["dsa", "algorithms"],
    "createdAt": "2024-02-15T10:30:00Z",
    "updatedAt": "2024-02-15T10:30:00Z"
  }
}
```

---

### Get User Notes
Retrieve all user's notes.

**Request:**
```http
GET /user/notes
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "notes": [
    {
      "id": "note1",
      "userId": "user1",
      "title": "DSA Tips",
      "content": "Remember to practice...",
      "tags": ["dsa"],
      "createdAt": "2024-02-15T10:30:00Z",
      "updatedAt": "2024-02-15T10:30:00Z"
    }
  ]
}
```

---

### Update Note
Modify an existing note.

**Request:**
```http
PUT /user/notes/:noteId
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "DSA Tips & Tricks",
  "content": "Updated content...",
  "tags": ["dsa", "algorithms", "tips"]
}
```

**Response (200):**
```json
{
  "message": "Note updated successfully",
  "note": {
    "id": "note1",
    "userId": "user1",
    "title": "DSA Tips & Tricks",
    "content": "Updated content...",
    "tags": ["dsa", "algorithms", "tips"],
    "createdAt": "2024-02-15T10:30:00Z",
    "updatedAt": "2024-02-15T11:45:00Z"
  }
}
```

---

### Delete Note
Remove a note.

**Request:**
```http
DELETE /user/notes/:noteId
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "message": "Note deleted successfully"
}
```

---

### Toggle Bookmark
Add or remove a bookmark.

**Request:**
```http
POST /user/bookmarks/toggle
Authorization: Bearer <token>
Content-Type: application/json

{
  "itemId": "q1",
  "itemType": "question"
}
```

**Response (200):**
```json
{
  "message": "Bookmark added",
  "bookmarked": true
}
```

---

### Get Bookmarks
Retrieve all user's bookmarks.

**Request:**
```http
GET /user/bookmarks
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "bookmarks": [
    {
      "id": "b1",
      "userId": "user1",
      "itemId": "q1",
      "itemType": "question",
      "createdAt": "2024-02-15T10:30:00Z"
    }
  ]
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "message": "All fields are required"
}
```

### 401 Unauthorized
```json
{
  "message": "Invalid credentials"
}
```

### 403 Forbidden
```json
{
  "message": "Invalid or expired token"
}
```

### 404 Not Found
```json
{
  "message": "Question not found"
}
```

### 500 Internal Server Error
```json
{
  "message": "Internal server error",
  "error": {}
}
```

---

## Rate Limits
- No official rate limiting implemented (add in production)
- Recommended: 100 requests per minute per IP

## CORS Configuration
- Allowed origins: `http://localhost:3000` (development)
- Allowed methods: GET, POST, PUT, DELETE
- Allowed headers: Content-Type, Authorization

---

**Last Updated:** February 2024
**API Version:** v1.0
