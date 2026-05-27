import express from 'express';
import { getQuestions, getQuestion, submitAnswer, getUserProgress } from '../controllers/questionController.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.get('/', getQuestions);
router.get('/:id', getQuestion);

// Protected routes
router.post('/submit', authenticateToken, submitAnswer);
router.get('/user/progress', authenticateToken, getUserProgress);

export default router;
