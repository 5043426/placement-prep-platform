import express from 'express';
import {
  getInterviewQuestions,
  getInterviewResponse,
  getInterviewExperiences,
  addInterviewExperience,
} from '../controllers/interviewController.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Mock interview routes
router.get('/questions', getInterviewQuestions);
router.post('/response', authenticateToken, getInterviewResponse);

// Interview experiences routes
router.get('/experiences', getInterviewExperiences);
router.post('/experiences', authenticateToken, addInterviewExperience);

export default router;
