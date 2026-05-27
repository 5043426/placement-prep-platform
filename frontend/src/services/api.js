import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API
export const authAPI = {
  signup: (data) => api.post('/auth/signup', data),
  login: (data) => api.post('/auth/login', data),
  getProfile: () => api.get('/auth/profile'),
  updateProfile: (data) => api.put('/auth/profile', data),
};

// Questions API
export const questionsAPI = {
  getQuestions: (category) => api.get('/questions', { params: { category } }),
  getQuestion: (id) => api.get(`/questions/${id}`),
  submitAnswer: (data) => api.post('/questions/submit', data),
  getProgress: () => api.get('/questions/user/progress'),
};

// Challenges API
export const challengesAPI = {
  getChallenges: (filters) => api.get('/challenges', { params: filters }),
  getChallenge: (id) => api.get(`/challenges/${id}`),
  submitSolution: (data) => api.post('/challenges/submit', data),
  getProgress: () => api.get('/challenges/user/progress'),
};

// Interview API
export const interviewAPI = {
  getQuestions: () => api.get('/interview/questions'),
  getResponse: (data) => api.post('/interview/response', data),
  getExperiences: (filters) => api.get('/interview/experiences', { params: filters }),
  addExperience: (data) => api.post('/interview/experiences', data),
};

// Leaderboard API
export const leaderboardAPI = {
  getLeaderboard: (limit) => api.get('/leaderboard', { params: { limit } }),
  getUserRank: () => api.get('/leaderboard/rank'),
};

// Bookmarks API
export const bookmarksAPI = {
  saveNote: (data) => api.post('/user/notes', data),
  getNotes: () => api.get('/user/notes'),
  updateNote: (id, data) => api.put(`/user/notes/${id}`, data),
  deleteNote: (id) => api.delete(`/user/notes/${id}`),
  toggleBookmark: (data) => api.post('/user/bookmarks/toggle', data),
  getBookmarks: () => api.get('/user/bookmarks'),
};

export default api;
