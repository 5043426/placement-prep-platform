import express from 'express';
import {
  getChallenges,
  getChallenge,
  submitChallengeSolution,
  getUserChallengeProgress,
} from '../controllers/challengeController.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.get('/', getChallenges);
router.get('/:id', getChallenge);

// Protected routes
router.post('/submit', authenticateToken, submitChallengeSolution);
router.get('/user/progress', authenticateToken, getUserChallengeProgress);

export default router;
